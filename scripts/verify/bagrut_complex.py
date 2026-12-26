"""Verify all numeric answers for the full graphical Bagrut 572 complex solutions."""
import math
import cmath

# 1. 572-2026-1-q3 (Winter 2026 Q3)
theta = 45
r = 8 * math.sqrt(2)
x = r * math.cos(math.radians(theta))
y = r * math.sin(math.radians(theta))
assert abs(y - x**2 / 8) < 1e-12
S_II = 0.5 * (2 * r) * (2 / r)  # = 2
S_I = 0.5 * (2 / r) ** 2        # = 2 / r^2
assert abs(S_II / S_I - 128) < 1e-12

# 2. 572-2026-6-q3 (Summer 2026 Moed A Q3)
# Roots of z^3 = -64
roots_26a = [4 * cmath.rect(1, math.radians(60 + 120 * k)) for k in range(3)]
for z in roots_26a:
    assert abs(z**3 - (-64)) < 1e-10
# Area of ABCD: diagonals 12 and 12 at 30 deg
S_26a = 0.5 * 12 * 12 * math.sin(math.radians(30))
assert abs(S_26a - 36) < 1e-12
# u = 5 cis 75
u = 5 * cmath.rect(1, math.radians(75))
lhs = u.conjugate() + 1 / u
rhs = 5.2 * cmath.rect(1, math.radians(285))
assert abs(lhs - rhs) < 1e-12

# 3. 572-2026-8-q3 (Summer 2026 Moed B Q3)
z1 = cmath.rect(1, math.radians(45))
z2 = cmath.rect(1, math.radians(135))
w = z1 * z2 + z1 / z2
assert abs(w - (-1 - 1j)) < 1e-12
rhs_26b = 128 * (z1 * w) ** 2
assert abs(rhs_26b - (-256)) < 1e-10
b = 3.5
S_26b = 0.5 * b * (4 * math.sqrt(2))
assert abs(S_26b - 7 * math.sqrt(2)) < 1e-12

# 4. 572-2025-8-q3 (Summer 2025 Moed B Q3)
z1_25b = 2 + 3j
z2_25b = (-19 + 4j) / z1_25b
assert abs(z2_25b - (-2 + 5j)) < 1e-12
assert abs((z1_25b + z2_25b) - 8j) < 1e-12
# 6 vertices on R=2 with central angles 30, 60, 60, 30, 90, 90
S_25b = 0.5 * 4 * (2 * math.sin(math.radians(30)) + 2 * math.sin(math.radians(60)) + 2 * math.sin(math.radians(90)))
assert abs(S_25b - (6 + 2 * math.sqrt(3))) < 1e-12

# 5. 572-2025-6-q3 (Summer 2025 Moed A Q3)
for z in [2, 2j]:
    assert abs(z**2 - (2 + 2j) * z + 4j) < 1e-12
    assert abs(abs(z) - abs(z - (2 + 2j))) < 1e-12
assert 2**8 == 256
assert 360 // 15 == 24

# 6. 572-2025-1-q3 (Winter 2025 Q3)
theta_25w = 157.5
assert abs(0.5 * math.sin(math.radians(360 - 2 * theta_25w)) - math.sqrt(2) / 4) < 1e-12
r_25w = math.sqrt(62 / (8 * math.sin(math.radians(22.5))))
assert abs(r_25w - 4.5) < 0.005

# 7. 572-2024-1-q3 (Winter 2024 Q3 — Complex + Geometric Sequence)
zM = 6 + 8j
zA = 3 + 4j
assert abs(abs(zM) - 2 * abs(zA)) < 1e-12
q_mag = 2 ** 0.25
S_24w = sum((abs(zA) * (q_mag ** k)) ** 2 for k in range(10))
assert abs(S_24w - 775 * (math.sqrt(2) + 1)) < 1e-9

print("ALL 7 BAGRUT 572 COMPLEX SOLUTIONS VERIFIED OK!")
print(f"2025-1 r = {r_25w:.4f}")
print(f"2024-1 S10 = {S_24w:.4f}")
