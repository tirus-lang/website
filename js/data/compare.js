// One program in each language, with the same equations in all four: the "butterfly effect" (Lorenz) ones,
// for 10,000 starting points and 50,000 steps. It is samples/swarm.tirus, with plain "for" and 10 times as many steps. All of them print "Point 500 is at x = 9.768104201632642".
// Python uses NumPy, because plain Python takes many times longer.
// 10,000 is the size that suits NumPy best: the gap to Tirus is about 20 times with 1,000, 6.5 with 30,000 and 17 with 100,000.
// The speeds in race.js are for exactly this code, so time it again after any change.
export const COMPARE = {
  Python: `import numpy as np

x = np.arange(10000) * 0.001
y = np.ones(10000)
z = np.full(10000, 20.0)
dt = 0.004
for _ in range(50000):
    dx = 10.0 * (y - x)
    dy = x * (28.0 - z) - y
    dz = x * y - z * 8.0 / 3.0
    x += dx * dt
    y += dy * dt
    z += dz * dt
print(f"Point 500 is at x = {x[500]}")`,
  C: `#include <stdio.h>

typedef struct {
    double x, y, z;
} Point;

int main(void) {
    static Point swarm[10000];
    for (int i = 0; i < 10000; i++)
        swarm[i] = (Point){i * 0.001, 1.0, 20.0};
    double dt = 0.004;
    for (int n = 0; n < 50000; n++) {
        for (int i = 0; i < 10000; i++) {
            Point *p = &swarm[i];
            double dx = 10.0 * (p->y - p->x);
            double dy = p->x * (28.0 - p->z) - p->y;
            double dz = p->x * p->y - p->z * 8.0 / 3.0;
            p->x += dx * dt;
            p->y += dy * dt;
            p->z += dz * dt;
        }
    }
    printf("Point 500 is at x = %.16g\\n", swarm[500].x);
}`,
  Rust: `struct Point {
    x: f64, y: f64, z: f64,
}

fn main() {
    let mut swarm = Vec::with_capacity(10000);
    for i in 0..10000 {
        swarm.push(Point { x: i as f64 * 0.001, y: 1.0, z: 20.0 });
    }
    let dt = 0.004;
    for _ in 0..50000 {
        for p in &mut swarm {
            let dx = 10.0 * (p.y - p.x);
            let dy = p.x * (28.0 - p.z) - p.y;
            let dz = p.x * p.y - p.z * 8.0 / 3.0;
            p.x += dx * dt;
            p.y += dy * dt;
            p.z += dz * dt;
        }
    }
    println!("Point 500 is at x = {}", swarm[500].x);
}`,
  Tirus: `struct Point:
    x: f64, y: f64, z: f64

fn main():
    var swarm = slab[Point](10000)
    for i in 0..10000:
        mut swarm.push(Point(x: i.to_f64() * 0.001, y: 1.0, z: 20.0))
    dt = 0.004
    for _ in 0..50000:
        for p in mut swarm:
            dx = 10.0 * (p.y - p.x)
            dy = p.x * (28.0 - p.z) - p.y
            dz = p.x * p.y - p.z * 8.0 / 3.0
            p.x += dx * dt
            p.y += dy * dt
            p.z += dz * dt
    println("Point 500 is at x = {swarm[500].x}")`,
};
