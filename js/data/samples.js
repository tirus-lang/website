// Every sample shown on the site that comes from here has been run. `out` is its real output, `err` the code it must be refused with.
export const CODE = {
  hello: { src: `fn main() -> i64:
    println("Pick me up.")
    0`, out: "Pick me up." },
  basics: { src: `fn area(width: f64, height: f64) -> f64:
    width * height

fn main() -> i64:
    name = "Misu"
    var slices = 3
    slices += 1
    println("{name} has {slices} slices")
    println("Tray size: {area(2.5, 4.0)}")
    0`, out: "Misu has 4 slices\nTray size: 10.0" },
  frozen: { src: `fn main() -> i64:
    slices = 3
    slices += 1
    println("{slices}")
    0`, err: "E0202" },
  own: { src: `struct Order:
    name: str
    slices: i64

fn show(order: Order):
    println("{order.name}: {order.slices}")

fn add_slice(mut order: Order):
    order.slices += 1

fn serve(own order: Order):
    println("Served {order.name}")

fn main() -> i64:
    var order = Order(name: "tiramisu", slices: 2)
    show(order)
    add_slice(mut order)
    show(order)
    serve(own order)
    0`, out: "tiramisu: 2\ntiramisu: 3\nServed tiramisu" },
  moved: { src: `struct Order:
    name: str

fn serve(own order: Order):
    println("Served {order.name}")

fn main() -> i64:
    order = Order(name: "tiramisu")
    serve(own order)
    serve(own order)
    0`, err: "E0201" },
  flow: { src: `fn size(slices: i64) -> str:
    if slices > 8:
        "party"
    elif slices > 1:
        "sharing"
    else:
        "just for me"

fn main() -> i64:
    for n in [1, 4, 12]:
        println("{n}: {size(n)}")
    0`, out: "1: just for me\n4: sharing\n12: party" },
  errors: { src: `fn split(slices: i64, people: i64) -> i64 ! str:
    if people == 0:
        return err("nobody came")
    ok(slices / people)

fn plates(slices: i64, people: i64) -> i64 ! str:
    each = split(slices, people)?
    ok(each * people)

fn main() -> i64:
    println("{plates(9, 4) else 0} slices on plates")
    println("{plates(9, 0) else 0} slices on plates")
    0`, out: "8 slices on plates\n0 slices on plates" },
  par: { src: `fn main() -> i64:
    var temps = [71.5, 93.25, 88.0]
    par for t in mut temps:
        t -= 20.0
    println("Total: {temps ||> sum()}")
    0`, out: "Total: 192.75" },
  race: { src: `fn main() -> i64:
    temps = [71.5, 93.25, 88.0]
    var total = 0.0
    par for t in temps:
        total += t
    println("{total}")
    0`, err: "E0309" },
};
