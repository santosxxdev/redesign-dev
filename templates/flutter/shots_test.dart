// Pictures of one Flutter screen on every kind of window, without a phone or an emulator.
// 1. Copy to test/shots_test.dart in the project and fill in screen() and theme().
// 2. Old screen:  flutter test test/shots_test.dart --update-goldens --dart-define=TAG=old
// 3. New screen:  flutter test test/shots_test.dart --update-goldens --dart-define=TAG=new
// 4. Look at test/shots/*.png. Overflow, small touch areas, missing labels and weak contrast fail the test.
// Delete the file and its pictures when you are done, unless the project wants to keep them.
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

// TODO: the real screen with fake data and the project's providers and localizations.
Widget screen() => const Placeholder();
// TODO: the project's own themes.
ThemeData theme(Brightness brightness) => ThemeData(brightness: brightness);
const direction = TextDirection.rtl;

const tag = String.fromEnvironment('TAG', defaultValue: 'new');

Future<void> loadFont(String family, List<String> paths) async {
  final files = paths.map(File.new).where((file) => file.existsSync()).toList();
  if (files.isEmpty) return;
  final loader = FontLoader(family);
  for (final file in files) {
    loader.addFont(Future.value(ByteData.sublistView(file.readAsBytesSync())));
  }
  await loader.load();
}

void main() {
  setUpAll(() async {
    // Tests draw boxes instead of letters until a font is loaded. If the project ships its own
    // font files, load them here under their family name. These stand in for the system font.
    await loadFont('Roboto', [
      'C:/Windows/Fonts/segoeui.ttf', 'C:/Windows/Fonts/seguisb.ttf', 'C:/Windows/Fonts/segoeuib.ttf', // Windows
      '/System/Library/Fonts/Supplemental/Arial.ttf', '/System/Library/Fonts/Supplemental/Arial Bold.ttf', // macOS
      '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', // Linux
    ]);
    final flutter = Platform.environment['FLUTTER_ROOT'];
    if (flutter != null) await loadFont('MaterialIcons', ['$flutter/bin/cache/artifacts/material_fonts/materialicons-regular.otf']);
  });

  for (final (name, width, height, text, brightness) in const [
    ('phone', 390.0, 844.0, 1.0, Brightness.light),
    ('phone-dark', 390.0, 844.0, 1.0, Brightness.dark),
    ('small', 320.0, 568.0, 1.0, Brightness.light),
    ('large-text', 390.0, 844.0, 2.0, Brightness.light),
    ('landscape', 844.0, 390.0, 1.0, Brightness.light),
    ('foldable', 673.0, 841.0, 1.0, Brightness.light),
    ('tablet', 1180.0, 820.0, 1.0, Brightness.light),
    ('desktop', 1920.0, 1080.0, 1.0, Brightness.dark),
  ]) {
    testWidgets(name, (tester) async {
      tester.view.devicePixelRatio = 1;
      tester.view.physicalSize = Size(width, height);
      tester.platformDispatcher.textScaleFactorTestValue = text;
      addTearDown(tester.view.reset);
      addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
      await tester.pumpWidget(MaterialApp(
        debugShowCheckedModeBanner: false,
        theme: theme(brightness),
        home: Directionality(textDirection: direction, child: screen()),
      ));
      // Not pumpAndSettle: a loading animation never settles.
      await tester.pump(const Duration(seconds: 1));
      if (tag == 'new') expect(tester.takeException(), isNull);
      await expectLater(find.byType(MaterialApp), matchesGoldenFile('shots/$tag-$name.png'));
      if (tag != 'new') return;
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await expectLater(tester, meetsGuideline(textContrastGuideline));
    });
  }
}
