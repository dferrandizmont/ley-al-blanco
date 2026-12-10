import '../../l10n/app_localizations.dart';

/// Muestra minutos y segundos hasta 60 minutos; por encima, solo el exceso.
/// El tope es de presentación y no modifica la duración original.
String formatElapsedTime(Duration elapsed, AppLocalizations l10n) {
  // Si el reloj del móvil retrocedió, la entrega puede quedar antes del inicio.
  if (elapsed.isNegative) elapsed = Duration.zero;
  if (elapsed > const Duration(minutes: 60)) {
    return l10n.elapsedOverSixtyMinutes;
  }
  return l10n.elapsedMinutesSeconds(
    elapsed.inMinutes,
    elapsed.inSeconds.remainder(60),
  );
}
