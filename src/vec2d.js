class Vector2 {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    // ---------- Creation ----------

    clone() {
        return new Vector2(this.x, this.y);
    }

    copy(v) {
        this.x = v.x;
        this.y = v.y;
        return this;
    }

    static zero() {
        return new Vector2(0, 0);
    }

    static one() {
        return new Vector2(1, 1);
    }

    static fromAngle(angle, length = 1) {
        return new Vector2(
            Math.cos(angle) * length,
            Math.sin(angle) * length
        );
    }

    // ---------- Arithmetic ----------

    add(v) {
        return new Vector2(
            this.x + v.x,
            this.y + v.y
        );
    }

    subtract(v) {
        return new Vector2(
            this.x - v.x,
            this.y - v.y
        );
    }

    multiply(scalar) {
        return new Vector2(
            this.x * scalar,
            this.y * scalar
        );
    }

    divide(scalar) {
        return new Vector2(
            this.x / scalar,
            this.y / scalar
        );
    }

    // ---------- Measurements ----------

    magnitude() {
        return Math.hypot(this.x, this.y);
    }

    magnitudeSquared() {
        return this.x * this.x + this.y * this.y;
    }

    distanceTo(v) {
        return this.subtract(v).magnitude();
    }

    distanceSquaredTo(v) {
        return this.subtract(v).magnitudeSquared();
    }

    // ---------- Direction ----------

    normalize() {
        const mag = this.magnitude();

        if (mag === 0) {
            return Vector2.zero();
        }

        return this.divide(mag);
    }

    angle() {
        return Math.atan2(this.y, this.x);
    }

    // ---------- Products ----------

    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    cross(v) {
        return this.x * v.y - this.y * v.x;
    }

    // ---------- Transformations ----------

    rotate(angle) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        return new Vector2(
            this.x * cos - this.y * sin,
            this.x * sin + this.y * cos
        );
    }

    perpendicular() {
        return new Vector2(
            -this.y,
            this.x
        );
    }

    // ---------- Utilities ----------

    equals(v) {
        return this.x === v.x && this.y === v.y;
    }
    lerp(v, t) {
        return new Vector2(
            this.x + (v.x - this.x) * t,
            this.y + (v.y - this.y) * t
        );
    }
    toString() {
        return `(${this.x}, ${this.y})`;
    }
}
export default Vector2;