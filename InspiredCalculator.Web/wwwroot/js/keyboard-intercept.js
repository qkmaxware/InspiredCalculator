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
    if (!event.ctrlKey) {
        event.preventDefault();
    }

    try {
        DotNet.invokeMethodAsync('InspiredCalculator.Web', 'Input.KeyboardIntercept', event.ctrlKey, event.shiftKey, event.code);
    } catch (e) {
        console.log(e);
    }
});