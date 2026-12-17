import 'package:flutter/widgets.dart';

/// Use inside a bounded recording row. The parent owns the tap action.
class RecordingHeading extends StatelessWidget {
  const RecordingHeading({
    super.key,
    required this.title,
    required this.duration,
  });

  final String title;
  final String duration;

  @override
  Widget build(BuildContext context) {
    final style = DefaultTextStyle.of(context).style;
    return Wrap(
      alignment: WrapAlignment.spaceBetween,
      crossAxisAlignment: WrapCrossAlignment.center,
      spacing: 12,
      runSpacing: 4,
      children: [
        Text(title, style: style.copyWith(fontWeight: FontWeight.w600)),
        Text(
          duration,
          style: style.copyWith(
            fontFeatures: const [FontFeature.tabularFigures()],
          ),
        ),
      ],
    );
  }
}
