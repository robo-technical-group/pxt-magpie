namespace magpie {
    export interface MagpieSceneState {
        lastGesture?: MagpieGesture;
        gestureHandlers?: any;
        lastCustomGesture?: number;
        customGestureHandlers?: any;
        lastLightCondition?: MagpieLightCondition;
        lightHandlers?: any;
    }

    export interface MagpieGestureHandler {
        update: () => boolean;
        handler: () => void;
    }

    export function sceneState(): MagpieSceneState {
        const sc = game.currentScene();
        let state = sc.data["magpie.state"];
        if (!state) {
            state = sc.data["magpie.state"] = <MagpieSceneState>{
            };
        }
        return state;
    }


    function updateController() {
        const state = sceneState();
        // accelerometer
        if (state.lastGesture !== undefined) {
            const handler = state.gestureHandlers && state.gestureHandlers[state.lastGesture];
            if (handler) {
                state.lastGesture = undefined;
                handler();
            }
        }
        if (state.lastCustomGesture !== undefined) {
            const customHandler = state.customGestureHandlers && state.customGestureHandlers[state.lastCustomGesture] as MagpieGestureHandler;
            if (customHandler) {
                state.lastCustomGesture = undefined;
                customHandler.handler();
            }
        }

        // light sensor
        if (state.lightHandlers
            && state.lastLightCondition !== undefined
            && state.lightHandlers[state.lastLightCondition]) {
            const handler = state.lightHandlers[state.lastLightCondition];
            state.lastLightCondition = undefined;
            handler();
        }
    }

    function initController(s: scene.Scene) {
        s.eventContext.registerFrameHandler(scene.UPDATE_CONTROLLER_PRIORITY, updateController);
    }

    scene.Scene.initializers.push(initController);
}
