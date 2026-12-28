let state = ""
let atime = 0
input.onButtonPressed(Button.A, function () {
    if (!(state == "INTIMER")) {
        atime = input.runningTime()
        state = "INTIMER"
    } else {
        basic.showNumber((input.runningTime() - atime) / 1000)
    }
})
basic.forever(function () {
	
})
