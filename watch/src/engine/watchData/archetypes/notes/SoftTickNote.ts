import { EngineArchetypeDataName } from '@sonolus/core'

import { softTickBucketWindows } from '../../../../../../shared/src/engine/data/windows'
import { buckets } from '../../buckets'
import { scoreSystem } from '../Initialization'
import { Note } from './Note'

export class SoftTickNote extends Note {
    hasInput = true

    softTickImport = this.defineImport({
        judgment: { name: EngineArchetypeDataName.Judgment, type: DataType<Judgment> },
        accuracy: { name: EngineArchetypeDataName.Accuracy, type: Number },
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

        this.result.time = this.sharedMemory.targetTime

        if (!replay.isReplay) {
            this.result.bucket.index = this.bucket.index
        } else if (this.softTickImport.judgment) {
            this.result.bucket.index = this.bucket.index
            this.result.bucket.value =
                (this.softTickImport.accuracy + this.softTickImport.accuracyDiff) * 1000
        } else {
            this.sharedMemory.missTime = this.sharedMemory.targetTime
        }
    }
}
