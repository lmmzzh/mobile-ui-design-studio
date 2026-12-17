import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:studio_example/recording_heading.dart';

void main() {
  for (final direction in TextDirection.values) {
    for (final compact in [false, true]) {
      testWidgets('heading $direction compact=$compact', (tester) async {
        final title = compact ? 'Besprechung der Quartalsziele' : 'Notes';
        const time = '12:34';
        await tester.pumpWidget(
          Center(
            child: DefaultTextStyle(
              style: const TextStyle(fontSize: 16),
              child: Directionality(
                textDirection: direction,
                child: MediaQuery(
                  data: MediaQueryData(
                    textScaler: TextScaler.linear(compact ? 1.8 : 1),
                  ),
                  child: SizedBox(
                    width: compact ? 260 : 390,
                    child: RecordingHeading(title: title, duration: time),
                  ),
                ),
              ),
            ),
          ),
        );
        expect(tester.takeException(), isNull);
        final a = tester.getRect(find.text(title));
        final b = tester.getRect(find.text(time));
        final bounds = tester.getRect(find.byType(RecordingHeading));
        expect(a.overlaps(b), isFalse);
        expect(bounds.contains(b.center), isTrue);
        expect(b.left, greaterThanOrEqualTo(bounds.left));
        expect(b.right, lessThanOrEqualTo(bounds.right));
        if (compact) {
          expect(b.top, greaterThanOrEqualTo(a.bottom));
        } else if (direction == TextDirection.rtl) {
          expect(b.right, lessThan(a.left));
        } else {
          expect(b.left, greaterThan(a.right));
        }
      });
    }
  }
}
