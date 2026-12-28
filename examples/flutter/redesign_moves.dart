// The large moves of references/redesign.md as Flutter widgets, with two screens built from them.
// Flutter SDK only. Take the parts you need and feed them from the project's own theme and state.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// Edge plus two soft shadows. See "Depth" in references/tokens.md.
BoxDecoration raised(Color color, {double radius = 20}) => BoxDecoration(
      color: color,
      borderRadius: BorderRadius.circular(radius),
      border: Border.all(color: const Color(0x14000000)),
      boxShadow: const [
        BoxShadow(color: Color(0x0F000000), blurRadius: 2, offset: Offset(0, 1)),
        BoxShadow(color: Color(0x1A000000), blurRadius: 24, offset: Offset(0, 10)),
      ],
    );

/// Move: color block header, with a floating strip half on the block and half on the page.
class ColorBlockHeader extends StatelessWidget {
  const ColorBlockHeader({super.key, required this.color, required this.child, required this.strip, this.history = const []});

  final Color color;
  final Widget child;
  final Widget strip;

  /// Real values, oldest first. Leave it empty when there is no history: never invent a curve.
  final List<double> history;

  static const _overlap = 44.0;

  @override
  Widget build(BuildContext context) => Stack(children: [
        Positioned.fill(
          bottom: _overlap,
          child: ColoredBox(color: color),
        ),
        Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          SafeArea(bottom: false, child: Padding(padding: const EdgeInsets.fromLTRB(20, 12, 20, 0), child: child)),
          if (history.length < 2)
            const SizedBox(height: 32)
          else
            SizedBox(height: 124, child: CustomPaint(painter: _HistoryPainter(history, Directionality.of(context)))),
          Padding(padding: const EdgeInsets.symmetric(horizontal: 20), child: strip),
        ]),
      ]);
}

class _HistoryPainter extends CustomPainter {
  _HistoryPainter(this.values, this.direction);
  final List<double> values;
  final TextDirection direction;

  @override
  void paint(Canvas canvas, Size size) {
    final low = values.reduce((a, b) => a < b ? a : b), high = values.reduce((a, b) => a > b ? a : b);
    final span = high == low ? 1.0 : high - low;
    final bottom = size.height - 28, step = size.width / (values.length - 1);
    // Time runs with the reading direction, so the newest value is at the end of the line.
    Offset at(int i) => Offset(direction == TextDirection.rtl ? size.width - i * step : i * step, bottom - (values[i] - low) / span * 64);
    final line = Path()..moveTo(at(0).dx, at(0).dy);
    for (var i = 1; i < values.length; i++) {
      final a = at(i - 1), b = at(i), middle = (a.dx + b.dx) / 2;
      line.cubicTo(middle, a.dy, middle, b.dy, b.dx, b.dy);
    }
    final area = Path.from(line)
      ..lineTo(at(values.length - 1).dx, size.height)
      ..lineTo(at(0).dx, size.height)
      ..close();
    canvas
      ..drawPath(area, Paint()
        ..shader = const LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0x40FFFFFF), Color(0x00FFFFFF)]).createShader(Offset.zero & size))
      ..drawPath(line, Paint()
        ..color = Colors.white
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.5);
  }

  @override
  bool shouldRepaint(_HistoryPainter old) => old.values != values || old.direction != direction;
}

/// Move: photo with a cut. Wrap any image in ClipPath(clipper: SlantClipper()).
class SlantClipper extends CustomClipper<Path> {
  const SlantClipper({this.rise = .18});
  final double rise;

  @override
  Path getClip(Size size) => Path()
    ..lineTo(size.width, 0)
    ..lineTo(size.width, size.height * (1 - rise))
    ..lineTo(0, size.height)
    ..close();

  @override
  bool shouldReclip(SlantClipper old) => old.rise != rise;
}

/// Move: instrument. One large value over its natural scale. Drag it, or step it with a screen reader.
class RulerPicker extends StatefulWidget {
  const RulerPicker({super.key, required this.label, required this.unit, required this.value, required this.min, required this.max, required this.onChanged});
  final String label, unit;
  final int value, min, max;
  final ValueChanged<int> onChanged;

  @override
  State<RulerPicker> createState() => _RulerPickerState();
}

class _RulerPickerState extends State<RulerPicker> {
  static const _gap = 11.0;
  late double _exact = widget.value.toDouble();

  void _move(double next) {
    final before = _exact.round();
    setState(() => _exact = next.clamp(widget.min, widget.max).toDouble());
    if (_exact.round() == before) return;
    HapticFeedback.selectionClick();
    widget.onChanged(_exact.round());
  }

  @override
  void didUpdateWidget(RulerPicker old) {
    super.didUpdateWidget(old);
    if (widget.value != _exact.round()) _exact = widget.value.toDouble();
  }

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    String say(int v) => '${v.clamp(widget.min, widget.max)} ${widget.unit}';
    final now = _exact.round();
    return Semantics(
      slider: true,
      label: widget.label,
      value: say(now),
      increasedValue: say(now + 1),
      decreasedValue: say(now - 1),
      onIncrease: () => _move(now + 1),
      onDecrease: () => _move(now - 1),
      excludeSemantics: true,
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onHorizontalDragUpdate: (drag) => _move(_exact - drag.delta.dx / _gap),
        onHorizontalDragEnd: (_) => setState(() => _exact = _exact.roundToDouble()),
        // A scale reads low to high from the left in every language.
        child: Directionality(
          textDirection: TextDirection.ltr,
          child: Column(children: [
            FittedBox(
              child: Text.rich(TextSpan(children: [
                TextSpan(text: '$now', style: const TextStyle(fontSize: 96, height: 1, fontWeight: FontWeight.w700, letterSpacing: -3, fontFeatures: [FontFeature.tabularFigures()])),
                TextSpan(text: ' ${widget.unit}', style: TextStyle(fontSize: 20, color: scheme.onSurfaceVariant)),
              ])),
            ),
            const SizedBox(height: 12),
            SizedBox(
              height: 76,
              width: double.infinity,
              child: CustomPaint(painter: _RulerPainter(_exact, widget.min, widget.max, scheme, DefaultTextStyle.of(context).style.fontFamily)),
            ),
          ]),
        ),
      ),
    );
  }
}

class _RulerPainter extends CustomPainter {
  _RulerPainter(this.value, this.min, this.max, this.scheme, this.family);
  final double value;
  final int min, max;
  final ColorScheme scheme;
  final String? family;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.clipRect(Offset.zero & size);
    final center = size.width / 2;
    for (var v = min; v <= max; v++) {
      final x = center + (v - value) * _RulerPickerState._gap;
      if (x < -20 || x > size.width + 20) continue;
      final fade = (1 - (x - center).abs() / center).clamp(0.0, 1.0), major = v % 5 == 0;
      canvas.drawLine(Offset(x, major ? 0 : 14), Offset(x, 44), Paint()
        ..color = (major ? scheme.onSurface : scheme.onSurfaceVariant).withValues(alpha: fade)
        ..strokeWidth = major ? 2.5 : 1.5);
      if (!major || fade < .25) continue;
      final text = TextPainter(
        text: TextSpan(text: '$v', style: TextStyle(fontFamily: family, fontSize: 12, color: scheme.onSurfaceVariant)),
        textDirection: TextDirection.ltr,
      )..layout();
      text.paint(canvas, Offset(x - text.width / 2, 56));
      text.dispose();
    }
    canvas.drawRRect(RRect.fromRectAndRadius(Rect.fromLTWH(center - 2, 0, 4, 52), const Radius.circular(2)), Paint()..color = scheme.primary);
  }

  @override
  bool shouldRepaint(_RulerPainter old) => old.value != value || old.scheme != scheme || old.min != min || old.max != max;
}

// ---------------------------------------------------------------- the two screens

class Movement {
  const Movement(this.icon, this.name, this.day, this.amount);
  final IconData icon;
  final String name, day, amount;
  bool get isIn => amount.startsWith('+');
}

class WalletScreen extends StatelessWidget {
  const WalletScreen({super.key, required this.history, required this.movements, required this.onAction});
  final List<double> history;
  final List<Movement> movements;
  final ValueChanged<String> onAction;

  static const _actions = [(Icons.north_east, 'تحويل'), (Icons.south_west, 'استلام'), (Icons.receipt_long_outlined, 'فواتير'), (Icons.phone_iphone, 'شحن')];

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context), scheme = theme.colorScheme;
    Widget figure(IconData icon, String label, String value) => Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(children: [
                Icon(icon, size: 16, color: scheme.onSurfaceVariant),
                const SizedBox(width: 6),
                Flexible(child: Text(label, style: TextStyle(fontSize: 13, color: scheme.onSurfaceVariant))),
              ]),
              const SizedBox(height: 2),
              FittedBox(child: Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w600))),
            ]),
          ),
        );
    return AnnotatedRegion(
      value: SystemUiOverlayStyle.light,
      child: Scaffold(
        body: ListView(padding: const EdgeInsets.only(bottom: 32), children: [
          ColorBlockHeader(
            color: scheme.primary,
            history: history,
            strip: DecoratedBox(
              decoration: raised(scheme.surface),
              child: Row(children: [
                figure(Icons.south_west, 'دخل', '18,000'),
                SizedBox(width: 1, height: 44, child: ColoredBox(color: scheme.outlineVariant)),
                figure(Icons.north_east, 'مصروف', '5,519.50'),
              ]),
            ),
            child: DefaultTextStyle.merge(
              style: TextStyle(color: scheme.onPrimary),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [
                  const Expanded(child: Text('أهلًا أحمد', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600))),
                  IconButton(
                    tooltip: 'الإشعارات',
                    onPressed: () => onAction('الإشعارات'),
                    style: IconButton.styleFrom(minimumSize: const Size(48, 48), foregroundColor: scheme.onPrimary, backgroundColor: scheme.onPrimary.withValues(alpha: .16)),
                    icon: const Icon(Icons.notifications_none),
                  ),
                ]),
                const SizedBox(height: 12),
                const Text('الرصيد', style: TextStyle(fontSize: 14)),
                const FittedBox(
                  child: Text.rich(TextSpan(children: [
                    TextSpan(text: '12,480.50', style: TextStyle(fontSize: 46, height: 1.2, fontWeight: FontWeight.w700)),
                    TextSpan(text: '  ج.م', style: TextStyle(fontSize: 18)),
                  ])),
                ),
              ]),
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 24, 12, 24),
            child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              for (final (i, (icon, label)) in _actions.indexed)
                Expanded(
                  child: InkWell(
                    borderRadius: BorderRadius.circular(20),
                    onTap: () => onAction(label),
                    child: Column(children: [
                      Container(
                        width: 56,
                        height: 56,
                        margin: const EdgeInsets.only(bottom: 8),
                        decoration: BoxDecoration(color: i == 0 ? scheme.primary : scheme.primaryContainer, borderRadius: BorderRadius.circular(20)),
                        child: Icon(icon, color: i == 0 ? scheme.onPrimary : scheme.onPrimaryContainer),
                      ),
                      Text(label, textAlign: TextAlign.center, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500)),
                    ]),
                  ),
                ),
            ]),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Column(children: [
              Row(children: [
                const Expanded(child: Text('العمليات', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w600))),
                TextButton(onPressed: () => onAction('الكل'), child: const Text('الكل')),
              ]),
              for (final (i, one) in movements.indexed) ...[
                if (i > 0) Divider(height: 1, color: scheme.outlineVariant),
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 12),
                  child: Row(children: [
                    Container(
                      width: 44,
                      height: 44,
                      decoration: BoxDecoration(color: scheme.surfaceContainerHigh, borderRadius: BorderRadius.circular(16)),
                      child: Icon(one.icon, size: 22, color: scheme.onSurfaceVariant),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(one.name, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w500)),
                        Text(one.day, style: TextStyle(fontSize: 13, color: scheme.onSurfaceVariant)),
                      ]),
                    ),
                    const SizedBox(width: 12),
                    Text(one.amount, textDirection: TextDirection.ltr, style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600, color: one.isIn ? scheme.tertiary : null)),
                  ]),
                ),
              ],
            ]),
          ),
        ]),
      ),
    );
  }
}

class PlanScreen extends StatefulWidget {
  const PlanScreen({super.key, required this.photo, required this.onNext, required this.onBack});
  final ImageProvider photo;
  final void Function(int weight, int age, String goal) onNext;
  final VoidCallback onBack;

  @override
  State<PlanScreen> createState() => _PlanScreenState();
}

class _PlanScreenState extends State<PlanScreen> {
  static const _goals = ['Get fitter', 'Lose weight', 'Gain muscle'];
  int _weight = 54, _age = 36;
  String _goal = _goals.first;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    Widget step(IconData icon, String tip, int by) => IconButton.filledTonal(
          tooltip: tip,
          style: IconButton.styleFrom(minimumSize: const Size(48, 48), backgroundColor: scheme.surfaceContainerHighest, foregroundColor: scheme.onSurface),
          onPressed: _age + by < 14 || _age + by > 99 ? null : () => setState(() => _age += by),
          icon: Icon(icon),
        );
    return Scaffold(
      body: ListView(padding: EdgeInsets.zero, children: [
        ClipPath(
          clipper: const SlantClipper(),
          child: Image(image: widget.photo, height: MediaQuery.sizeOf(context).height * .42, fit: BoxFit.cover, alignment: const Alignment(0, -.6), excludeFromSemantics: true),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 4, 20, 20),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            const Text.rich(
              TextSpan(text: 'Build your plan\n', style: TextStyle(fontWeight: FontWeight.w300), children: [TextSpan(text: 'on today’s weight', style: TextStyle(fontWeight: FontWeight.w700))]),
              style: TextStyle(fontSize: 28, height: 1.15),
            ),
            const SizedBox(height: 12),
            RulerPicker(label: 'Weight', unit: 'kg', value: _weight, min: 35, max: 160, onChanged: (v) => setState(() => _weight = v)),
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.fromLTRB(16, 8, 8, 8),
              decoration: BoxDecoration(color: scheme.surfaceContainer, borderRadius: BorderRadius.circular(20)),
              child: Row(children: [
                const Expanded(child: Text('Age', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w500))),
                step(Icons.remove, 'One less', -1),
                Padding(padding: const EdgeInsets.symmetric(horizontal: 12), child: Text('$_age', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w600))),
                step(Icons.add, 'One more', 1),
              ]),
            ),
            const SizedBox(height: 12),
            Wrap(spacing: 8, runSpacing: 8, children: [
              for (final goal in _goals)
                ChoiceChip(
                  label: Text(goal),
                  showCheckmark: false,
                  selected: goal == _goal,
                  onSelected: (_) => setState(() => _goal = goal),
                  selectedColor: scheme.onSurface,
                  labelStyle: TextStyle(fontWeight: FontWeight.w600, color: goal == _goal ? scheme.surface : scheme.onSurface),
                  padding: const EdgeInsets.symmetric(vertical: 10),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                  side: BorderSide(color: scheme.outlineVariant),
                ),
            ]),
          ]),
        ),
      ]),
      bottomNavigationBar: SafeArea(
        minimum: const EdgeInsets.fromLTRB(20, 8, 20, 20),
        child: Row(children: [
          IconButton.filledTonal(tooltip: 'Back', onPressed: widget.onBack, style: IconButton.styleFrom(minimumSize: const Size(54, 54), backgroundColor: scheme.surfaceContainerHighest, foregroundColor: scheme.onSurface), icon: const Icon(Icons.arrow_back)),
          const SizedBox(width: 12),
          Expanded(
            child: FilledButton(
              onPressed: () => widget.onNext(_weight, _age, _goal),
              style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(54), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16))),
              child: const Text('Next', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
            ),
          ),
        ]),
      ),
    );
  }
}
