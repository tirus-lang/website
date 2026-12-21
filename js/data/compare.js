// One program in each language, with the same equations in all four: the "butterfly effect" (Lorenz) ones,
// for 10,000 starting points and 50,000 steps. All of them print "Butterfly 500: -0.8678943847150984".
// Python uses NumPy, because plain Python takes many times longer.
// 10,000 is the size that suits NumPy best: with 1,000 or 100,000 its gap to Tirus is about 15 times or more.
// The speeds in race.js are for exactly this code, so time it again after any change.
// PRE-LAUNCH: the Tirus struct has its fields on one line, which the compiler does not accept yet (see dev/plans/BACKLOG.md).
// The time was measured with one field per line. Before publishing, add the syntax or go back to one per line.
export const COMPARE = {
  Python: `import numpy as np

x = np.arange(10000.0)
y = np.ones(10000)
z = np.ones(10000)
dt = 0.0001
for _ in range(50000):
    dx = 10.0 * (y - x)
    dy = x * (28.0 - z) - y
    dz = x * y - z * 8.0 / 3.0
    x += dx * dt
    y += dy * dt
    z += dz * dt
print(f"Butterfly 500: {x[500]}")`,
  C: `#include <stdio.h>

typedef struct {
    double x, y, z;
} Butterfly;

int main(void) {
    static Butterfly swarm[10000];
    for (int i = 0; i < 10000; i++)
        swarm[i] = (Butterfly){i, 1.0, 1.0};
    double dt = 0.0001;
    for (int n = 0; n < 50000; n++) {
        for (int i = 0; i < 10000; i++) {
            Butterfly *b = &swarm[i];
            double dx = 10.0 * (b->y - b->x);
            double dy = b->x * (28.0 - b->z) - b->y;
            double dz = b->x * b->y - b->z * 8.0 / 3.0;
            b->x += dx * dt;
            b->y += dy * dt;
            b->z += dz * dt;
        }
    }
    printf("Butterfly 500: %.16g\\n", swarm[500].x);
}`,
  Rust: `struct Butterfly {
    x: f64, y: f64, z: f64,
}

fn main() {
    let mut swarm = Vec::with_capacity(10000);
    for i in 0..10000 {
        swarm.push(Butterfly { x: i as f64, y: 1.0, z: 1.0 });
    }
    let dt = 0.0001;
    for _ in 0..50000 {
        for b in &mut swarm {
            let dx = 10.0 * (b.y - b.x);
            let dy = b.x * (28.0 - b.z) - b.y;
            let dz = b.x * b.y - b.z * 8.0 / 3.0;
            b.x += dx * dt;
            b.y += dy * dt;
            b.z += dz * dt;
        }
    }
    println!("Butterfly 500: {}", swarm[500].x);
}`,
  Tirus: `struct Butterfly:
    x: f64, y: f64, z: f64

fn main():
    var swarm = slab[Butterfly](10000)
    for i in 0..10000:
        mut swarm.push(Butterfly(x: i.to_f64(), y: 1.0, z: 1.0))
    dt = 0.0001
    for _ in 0..50000:
        for b in mut swarm:
            dx = 10.0 * (b.y - b.x)
            dy = b.x * (28.0 - b.z) - b.y
            dz = b.x * b.y - b.z * 8.0 / 3.0
            b.x += dx * dt
            b.y += dy * dt
            b.z += dz * dt
    println("Butterfly 500: {swarm[500].x}")`,
};

// "Break it": an off-by-one slip in the Tirus program above (the last butterfly is number 9,999, not 10,000)
// and what Tirus prints when it runs. The message is real output of the compiler, with the file renamed.
// "from" must match the painted Tirus code exactly, and the line number must match its last line.
export const SLIP = {
  from: "Butterfly 500: {swarm[500].x}",
  to: "Butterfly 10000: {swarm[10000].x}",
  says: `<i>$ tirusc run butterflies.tirus</i>
<b>tirus trap [oob]</b> at butterflies.tirus:17: index 10000 out of bounds for length 10000
<i>// It stops right there: no made-up number, no crash.</i>`,
};
