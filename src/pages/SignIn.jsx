import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { useTitle } from "../useTitle";
import { useShop } from "../context";

export default function SignIn() {
  useTitle("Sign in | Artlog");
  const shop = useShop();
  const [email, setEmail] = useState(shop.user?.email || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!email.includes("@") || password.length < 4) {
      setError("Use an email and a password of at least 4 characters. This stays on this device.");
      return;
    }
    shop.signIn(email.trim());
    setPassword("");
    setError("");
  };

  return (
    <>
      <section className="signin">
        {shop.user ? (
          <>
            <h1>Hello, {shop.user.name}</h1>
            <p className="muted">Signed in on this device as {shop.user.email}. No account is created anywhere else.</p>
            {shop.orders.length > 0 && (
              <ul className="order-list">
                {shop.orders.map((order) => (
                  <li key={order.id}>
                    <strong>{order.id}</strong>
                    <span>
                      {new Date(order.at).toLocaleDateString()} · {order.lines.reduce((sum, line) => sum + line.qty, 0)} prints ·{" "}
                      {shop.formatPrice(order.goods + order.shipping)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <button className="add-btn" onClick={shop.signOut}>
              Sign out
            </button>
            <Link to="/saved">See saved prints</Link>
          </>
        ) : (
          <>
            <h1>Sign in</h1>
            <p className="muted">A quiet account for saved prints and orders. It lives in this browser only.</p>
            <form onSubmit={submit}>
              <label>
                Email
                <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </label>
              <label>
                Password
                <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              </label>
              {error && <p className="form-error">{error}</p>}
              <button className="add-btn" type="submit">
                Continue
              </button>
            </form>
          </>
        )}
      </section>
      <Footer />
    </>
  );
}
