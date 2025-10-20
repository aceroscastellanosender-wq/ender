def on_forever():
    if True:
        while True:
            basic.show_string("Exelent")
            basic.show_icon(IconNames.YES)
    else:
        while False:
            basic.show_string("Fake")
            basic.show_icon(IconNames.NO)
basic.forever(on_forever)
