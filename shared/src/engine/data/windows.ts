export const windows = {
    perfect: Range.one.mul(3 / 60),
    great: Range.one.mul(5 / 60),
    good: Range.one.mul(7 / 60),
    bad: Range.one.mul(10 / 60),
}

export const softTickWindows = {
    perfect: new Range(-9 / 60, 0),
    great: new Range(-12 / 60, 0),
    good: new Range(-15 / 60, 0),
}

const toMs = ({ min, max }: Range) => new Range(Math.round(min * 1000), Math.round(max * 1000))

const toBucketWindows = ({
    perfect,
    great,
    good,
}: Record<'perfect' | 'great' | 'good', Range>) => ({
    perfect: toMs(perfect),
    great: toMs(great),
    good: toMs(good),
})

export const bucketWindows = toBucketWindows(windows)

export const softTickBucketWindows = toBucketWindows(softTickWindows)
