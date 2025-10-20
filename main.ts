basic.forever(function () {
    if (true) {
        while (true) {
            basic.showString("Exelent")
            basic.showIcon(IconNames.Yes)
        }
    } else {
        while (false) {
            basic.showString("Fake")
            basic.showIcon(IconNames.No)
        }
    }
})
