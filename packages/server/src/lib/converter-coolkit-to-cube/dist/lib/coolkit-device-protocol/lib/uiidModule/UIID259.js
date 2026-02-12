'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID259_PROTOCOL = void 0;
exports.UIID259_PROTOCOL = {
    uiid: 259,
    initParams: (device) => {
        const {
            players,
            playbackState,
            positionMillis,
            volume,
            muted = false,
            currentItem,
            nextItem,
            lastSubsEventTimes,
            shuffle = false,
            repeat = false,
            repeatOne = false,
            canSeek = true,
            canPlay = true,
            canPause = true,
            canSkipToPrevious = true,
            canSkip = true,
            canRepeat = true,
            canRepeatOne = true,
            canShuffle = true
        } = device.itemData.params;
        return {
            playbackState,
            positionMillis,
            volume,
            muted,
            currentItem,
            nextItem,
            lastSubsEventTimes,
            shuffle,
            repeat,
            repeatOne,
            canSeek,
            canPlay,
            canPause,
            canSkipToPrevious,
            canSkip,
            canRepeat,
            canRepeatOne,
            canShuffle,
            players
        };
    },
    controlItem: {
        setPositionMillis(controlItem) {
            const { positionMillis = 0 } = controlItem;
            return { positionMillis };
        },
        setVolume(controlItem) {
            const { volume = 0 } = controlItem;
            return { volume };
        },
        controlLoudSpeakerBox(controlItem) {
            const { playAction = 'Play' } = controlItem;
            return { playAction, NO_SAVE_DB: true };
        },
        changePlayMode(controlItem) {
            const { shuffle, repeat, repeatOne } = controlItem;
            if (shuffle !== undefined) {
                return {
                    shuffle
                };
            }
            return { repeat, repeatOne };
        }
    }
};
