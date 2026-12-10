import 'dart:io';
import 'dart:math';

import 'package:apto_armas/app.dart';
import 'package:apto_armas/core/database/app_database.dart';
import 'package:apto_armas/core/providers.dart';
import 'package:apto_armas/core/widgets/tema_card.dart';
import 'package:apto_armas/features/mock/application/mock_controller.dart';
import 'package:apto_armas/features/mock/application/mock_providers.dart';
import 'package:apto_armas/features/quiz/application/quiz_providers.dart';
import 'package:drift_flutter/drift_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:path_provider/path_provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../test/helpers.dart' show kTestNow;
import '../test/support/screen_support.dart';
import '../test/support/study_support.dart' show wrongOption;
import 'support/qa_harness.dart' show QaTester;
import 'support/qa_texts.dart' show T;
import 'support/store_demo.dart';

/// Driver of the README screenshots taken on a REAL Android emulator
/// (Pixel 7, 1080 x 2400). Not run on its own: `tool/screenshots/auto_android.py`
/// starts the bridge and runs this file with
/// `--dart-define=SCREENSHOT_BRIDGE=<url>` (and `--dart-define=SCREENSHOT_THEME=...`).
/// Without the bridge the test is skipped, so `flutter test integration_test`
/// (the QA battery) is not affected.
///
/// The eight scenes are the README screens (probabilidad, simulacro, fallos,
/// tarjetas de cifras, glosario, pregunta explicada, teoría, ajustes) in the
/// theme chosen by `SCREENSHOT_THEME` (light|dark), text scale 1, with the demo
/// data of `support/store_demo.dart` and the fixed clock of Thu 15 Oct 2026 18:30.
const String _bridge = String.fromEnvironment('SCREENSHOT_BRIDGE');
const String _theme = String.fromEnvironment(
  'SCREENSHOT_THEME',
  defaultValue: 'light',
);

typedef _Scene = Future<void> Function(WidgetTester tester);

const _scenes = <(String, _Scene)>[
  ('01-probabilidad', _sceneHome),
  ('02-simulacro', _sceneMockApto),
  ('03-fallos', _sceneMistakes),
  ('04-tarjetas-cifras', _sceneTarjetas),
  ('05-glosario', _sceneGlosario),
  ('06-preguntas-explicadas', _sceneMistakeSheet),
  ('07-teoria', _sceneTheory),
  ('08-ajustes', _sceneSettings),
];

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  testWidgets(
    'README screenshots in the real Android emulator',
    (tester) async {
      expect(
        Platform.isAndroid,
        isTrue,
        reason: 'Use tool/screenshots/auto_android.py',
      );
      expect(_bridge, startsWith('http://127.0.0.1:'));
      final base = Uri.parse(_bridge);
      final client = HttpClient()
        ..connectionTimeout = const Duration(seconds: 10);
      addTearDown(() => client.close(force: true));

      Future<void> capture(String name) async {
        final request = await client.postUrl(base.resolve('capture/$name'));
        final response = await request.close().timeout(
          const Duration(seconds: 90),
        );
        await response.drain<void>();
        expect(response.statusCode, HttpStatus.ok, reason: name);
      }

      for (final (name, scene) in _scenes) {
        final app = await _launch(tester);
        try {
          await scene(tester);
          await tester.pumpAndSettle();
          await tester.pumpFor(const Duration(milliseconds: 800));
          await capture(name);
        } finally {
          await app.dispose();
        }
      }
    },
    skip: _bridge.isEmpty,
    timeout: const Timeout(Duration(minutes: 30)),
  );
}

class _Running {
  _Running(this.tester, this.dbPath);

  final WidgetTester tester;
  final String dbPath;

  Future<void> dispose() async {
    await tester.pumpWidget(const SizedBox.shrink());
    await tester.runAsync(
      () => Future<void>.delayed(const Duration(milliseconds: 500)),
    );
    for (final suffix in ['', '-wal', '-shm', '-journal']) {
      final file = File('$dbPath$suffix');
      if (file.existsSync()) file.deleteSync();
    }
  }
}

DateTime _now = kTestNow;

Future<_Running> _launch(WidgetTester tester) async {
  _now = kTestNow;
  tester.platformDispatcher.textScaleFactorTestValue = 1;
  tester.platformDispatcher.platformBrightnessTestValue = _theme == 'dark'
      ? Brightness.dark
      : Brightness.light;
  addTearDown(tester.platformDispatcher.clearAllTestValues);

  final temp = await tester.runAsync(getTemporaryDirectory) as Directory;
  final prefs =
      await tester.runAsync(SharedPreferences.getInstance) as SharedPreferences;
  await tester.runAsync(prefs.clear);
  final dbPath =
      '${temp.path}${Platform.pathSeparator}'
      'readme_${DateTime.now().microsecondsSinceEpoch}.sqlite';

  await tester.pumpWidget(
    ProviderScope(
      key: UniqueKey(),
      retry: (count, error) => null,
      overrides: [
        sharedPreferencesProvider.overrideWithValue(prefs),
        clockProvider.overrideWithValue(() => _now),
        randomProvider.overrideWithValue(Random(7)),
        appDatabaseProvider.overrideWith((ref) {
          final db = AppDatabase(
            driftDatabase(
              name: 'apto_readme',
              native: DriftNativeOptions(databasePath: () async => dbPath),
            ),
          );
          ref.onDispose(db.close);
          return db;
        }),
      ],
      child: const LeyAlBlancoApp(),
    ),
  );
  await tester.waitFor(
    find.byType(TemaCard),
    count: 7,
    timeout: const Duration(seconds: 90),
    reason: 'Inicio (7 temas) after the bootstrap',
  );
  await tester.pumpFor(const Duration(milliseconds: 400));
  return _Running(tester, dbPath);
}

Future<void> _seedProgress(WidgetTester tester) async {
  final bank = await bankOf(tester);
  await containerOf(tester)
      .read(studyServiceProvider)
      .recordAnswers(demoProgress(bank));
  await tester.pumpAndSettle();
}

Future<void> _sceneHome(WidgetTester tester) => _seedProgress(tester);

Future<void> _sceneMockApto(WidgetTester tester) async {
  final container = containerOf(tester);
  final started = await container
      .read(mockServiceProvider)
      .startMock(timed: false, rng: Random(3));
  final provider = mockControllerProvider(started.id);
  container.listen(provider, (previous, next) {});
  await container.read(provider.future);
  final controller = container.read(provider.notifier);
  for (var i = 0; i < 20; i++) {
    controller.goTo(i);
    final q = started.questions[i];
    controller.select(const {3, 9, 16}.contains(i) ? wrongOption(q) : q.answer);
  }
  controller.goTo(0);
  _now = _now.add(kDemoMockTime);
  await controller.submit();
  await controller.pendingSaves;
  await pushRoute(tester, '/simulacro/${started.id}/resultado');
}

Future<void> _sceneMistakes(WidgetTester tester) async {
  await _seedProgress(tester);
  await pushRoute(tester, '/fallos');
}

Future<void> _sceneTarjetas(WidgetTester tester) async {
  await pushRoute(tester, '/cifras/tarjetas');
  await tester.tap(find.text(T.verRespuesta));
  await tester.pumpAndSettle();
  await tester.pumpFor(const Duration(milliseconds: 400));
}

Future<void> _sceneGlosario(WidgetTester tester) async {
  await pushRoute(tester, '/teoria/glosario');
}

Future<void> _sceneMistakeSheet(WidgetTester tester) async {
  await _seedProgress(tester);
  await pushRoute(tester, '/fallos');
  // Primera fila de Fallos, con su hoja de detalle.
  await tester.tap(find.textContaining('Fallada').first);
  await tester.pumpAndSettle();
  await tester.pumpFor(const Duration(milliseconds: 600));
  await tester.ensureVisible(find.text('Practicar esta pregunta'));
  await tester.pumpAndSettle();
  await tester.pumpFor(const Duration(milliseconds: 800));
}

Future<void> _sceneTheory(WidgetTester tester) async {
  await pushRoute(tester, '/teoria');
  // Overline pinta el título en mayúsculas.
  final temas = find.text('RESÚMENES POR TEMA');
  await tester.scrollUntilVisible(
    temas,
    250,
    scrollable: find.byWidgetPredicate(
      (w) => w is Scrollable && w.axisDirection == AxisDirection.down,
    ).first,
  );
  await tester.pumpAndSettle();
  await Scrollable.ensureVisible(tester.element(temas), alignment: .12);
  await tester.pumpAndSettle();
  await tester.pumpFor(const Duration(milliseconds: 400));
}

Future<void> _sceneSettings(WidgetTester tester) async {
  await pushRoute(tester, '/ajustes');
  await tester.scrollUntilVisible(
    find.textContaining(T.legal),
    250,
    scrollable: find.byWidgetPredicate(
      (w) => w is Scrollable && w.axisDirection == AxisDirection.down,
    ).first,
  );
  await tester.pumpAndSettle();
  await tester.pumpFor(const Duration(milliseconds: 400));
}
