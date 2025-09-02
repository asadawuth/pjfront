import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LayoutBeforeLogin from "../../component/login/LayoutBeforeLogin";
import { useAuth } from "../../hook/user-auth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    emailOrMobile: "",
    password: "",
    remember: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.emailOrMobile || !form.password) return;

    try {
      setSubmitting(true);
      await login({
        emailOrMobile: form.emailOrMobile,
        password: form.password,
      });
      navigate("/", { replace: true }); // ไปหน้าแรก/แดชบอร์ด
    } catch (err) {
      const msg = err?.response?.data?.message || "ล็อกอินไม่สำเร็จ";
      alert(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LayoutBeforeLogin text="login">
      <form className="space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email or phone
          </label>
          <input
            name="emailOrMobile"
            type="text"
            value={form.emailOrMobile}
            onChange={onChange}
            placeholder="Email or phone number"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            placeholder="password"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input
              name="remember"
              type="checkbox"
              checked={form.remember}
              onChange={onChange}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            Remember me
          </label>
          <Link to="/verifyemail" className="text-emerald-600 hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-emerald-600 py-2 text-white font-medium hover:bg-emerald-700 transition disabled:opacity-60"
        >
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </LayoutBeforeLogin>
  );
}
