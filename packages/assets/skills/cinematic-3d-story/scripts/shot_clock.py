"""Print weighted shot slots as CSV with contiguous, zero-based frame ranges."""
import argparse
import csv
import sys
from fractions import Fraction

BEATS = [
    ("bond", 7), ("threat", 10), ("decision", 13), ("pursuit", 22),
    ("reveal", 20), ("approach", 19), ("release", 10), ("alarm", 10),
    ("defend", 24), ("resolve", 7), ("return", 29), ("coda", 3),
]


def positive(value):
    try:
        number = Fraction(value)
        if number > 0:
            return number
    except (ValueError, ZeroDivisionError):
        pass
    raise argparse.ArgumentTypeError("use a positive number or fraction")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("seconds", type=positive)
    parser.add_argument("--fps", type=positive, default=Fraction(24))
    parser.add_argument("--slots", nargs="+", metavar="LABEL=WEIGHT",
                        help="replace default beats with ordered shots or beats")
    args = parser.parse_args()
    slots = BEATS
    if args.slots:
        slots = []
        for item in args.slots:
            key, _, value = item.partition("=")
            if not key or not key[0].isalpha() or not all(
                c.isalnum() or c in "_-" for c in key
            ):
                parser.error("use simple labels starting with a letter")
            try:
                slots.append((key, positive(value)))
            except argparse.ArgumentTypeError as exc:
                parser.error(str(exc))
    frames = round(args.seconds * args.fps)
    weight = sum(w for _, w in slots)
    rows = []
    cumulative = start = 0
    for index, (label, w) in enumerate(slots, 1):
        cumulative += w
        end = round(Fraction(frames * cumulative, weight))
        if end <= start:
            parser.error("slot below frame resolution, merge or rebalance slots")
        rows.append([index, label, start, end, end - start,
                     f"{float(start / args.fps):.3f}", f"{float(end / args.fps):.3f}",
                     "", "", "", ""])
        start = end
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(["id", "label", "in_frame", "out_exclusive", "frames",
                     "in_s", "out_s", "action", "camera", "sound", "continuity"])
    writer.writerows(rows)


if __name__ == "__main__":
    main()
