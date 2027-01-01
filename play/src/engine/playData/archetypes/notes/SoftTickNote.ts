import {
    softTickBucketWindows,
    softTickWindows,
    windows,
} from '../../../../../../shared/src/engine/data/windows'
import { buckets } from '../../buckets'
import { scoreSystem } from '../Initialization'
import { isInLane } from '../InputManager'
import { Note } from './Note'

export class SoftTickNote extends Note {
    hasInput = true

    export = this.defineExport({
        accuracyDiff: { name: 'accuracyDiff', type: Number },
    })

    bucket = buckets.softTickNote

    globalPreprocess() {
        this.bucket.set(softTickBucketWindows)

        this.archetypeScore.set({
            multiplier: 1,
        })

        this.archetypeLife.miss = -1
    }

    preprocess() {
        super.preprocess()

        scoreSystem.noteCount++
    }

    spawnOrder() {
        return 1000 + Math.min(this.sharedMemory.targetTime, this.strictSharedMemory.startTime)
    }

    shouldSpawn() {
        return time.now >= Math.min(this.sharedMemory.targetTime, this.strictSharedMemory.startTime)
    }

    initialize() {
        this.result.accuracy = windows.bad.max
    }

    updateSequential() {
        if (time.now - input.offset < this.sharedMemory.targetTime) return

        for (const touch of touches) {
            if (!isInLane(touch.position, this.import.lane, 0.9)) continue

            this.strictSharedMemory.lastTouchTime = time.now
        }

        this.complete(
            Math.min(
                this.strictSharedMemory.lastTouchTime - input.offset,
                this.sharedMemory.targetTime,
            ),
        )
    }

    updateParallel() {
        if (this.strictSharedMemory.breakTime) this.despawn = true
    }

    complete(hitTime: number) {
        this.result.judgment = input.judge(hitTime, this.sharedMemory.targetTime, softTickWindows)

        if (this.result.judgment) {
            const diff = hitTime - this.sharedMemory.targetTime

            this.result.accuracy = Math.min(diff - softTickWindows.perfect.min, 0)
            this.export('accuracyDiff', diff - this.result.accuracy)

            this.result.bucket.index = this.bucket.index
            this.result.bucket.value = diff * 1000

            this.strictSharedMemory.isHit = true
        }

        this.despawn = true
    }
}
