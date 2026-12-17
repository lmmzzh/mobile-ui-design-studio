import SwiftUI
import UIKit

// Both views display a localized title and a duration supplied by the host.
// Put the tap handler and accessibility action on the enclosing recording row.
@available(iOS 16.0, *)
struct RecordingHeading: View {
    let title: String
    let duration: String

    private var titleLabel: some View {
        Text(verbatim: title).font(.headline)
    }

    private var timeLabel: some View {
        Text(verbatim: duration).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
    }

    var body: some View {
        ViewThatFits(in: .horizontal) {
            HStack(alignment: .firstTextBaseline, spacing: 12) {
                titleLabel.fixedSize()
                Spacer(minLength: 0)
                timeLabel.fixedSize()
            }
            VStack(alignment: .leading, spacing: 4) {
                titleLabel
                timeLabel
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .fixedSize(horizontal: false, vertical: true)
        }
    }
}

final class RecordingHeadingView: UIView {
    private let titleLabel = UILabel()
    private let timeLabel = UILabel()
    private let stack = UIStackView()

    init(title: String, duration: String) {
        super.init(frame: .zero)
        titleLabel.text = title
        titleLabel.font = .preferredFont(forTextStyle: .headline)
        timeLabel.text = duration
        timeLabel.font = .preferredFont(forTextStyle: .subheadline)
        timeLabel.textColor = .secondaryLabel
        timeLabel.setContentHuggingPriority(.required, for: .horizontal)
        for label in [titleLabel, timeLabel] {
            label.adjustsFontForContentSizeCategory = true
            label.numberOfLines = 0
            stack.addArrangedSubview(label)
        }
        addSubview(stack)
        stack.translatesAutoresizingMaskIntoConstraints = false
        NSLayoutConstraint.activate([
            stack.leadingAnchor.constraint(equalTo: leadingAnchor),
            stack.trailingAnchor.constraint(equalTo: trailingAnchor),
            stack.topAnchor.constraint(equalTo: topAnchor),
            stack.bottomAnchor.constraint(equalTo: bottomAnchor)
        ])
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError() }

    override func layoutSubviews() {
        let limit = CGSize(width: CGFloat.greatestFiniteMagnitude, height: .greatestFiniteMagnitude)
        let requiredWidth = titleLabel.sizeThatFits(limit).width + 12 + timeLabel.sizeThatFits(limit).width
        let compact = requiredWidth > bounds.width
        let axis: NSLayoutConstraint.Axis = compact ? .vertical : .horizontal
        if stack.axis != axis || stack.spacing == 0 {
            stack.axis = axis
            stack.alignment = compact ? .leading : .firstBaseline
            stack.spacing = compact ? 4 : 12
        }
        super.layoutSubviews()
    }
}
