document.addEventListener("keydown", function(event) {
    var focused = document.activeElement;
    if (focused.tagName === "INPUT") {
        // Don't listen for input if in a text area unless Escape is pressed then unfocus the current element and continue
        if (event.code === "Escape") {
            document.activeElement.blur();
        } else {
            return;
        }
    }
    if (event.ctrlKey) {
        return;
    }

    try {
        if (event.code === "ShiftLeft" || event.code === "ShiftRight" || event.code === "ControlLeft" || event.code === "ControlRight" || event.code === "AltLeft" || event.code === "AltRight") {
            return;
        }
        DotNet.invokeMethodAsync('InspiredCalculator.Desktop', 'Input.KeyboardIntercept', event.ctrlKey, event.shiftKey, event.code, event.key);
    } catch (e) {
        console.log(e);
    }
});