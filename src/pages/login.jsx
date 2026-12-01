import Btn from "../ui/btn";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../lib/authSchema";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

function Login({ setCurrentUser }) {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const handleLogin = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((user) => user.email === data.email.toLowerCase());

    if (!user) {
      toast.error("You are not registered. Please create an account.");
      return;
    }

    if (user.password !== data.password) {
      toast.error("Incorrect password!");
      return;
    }

    setCurrentUser(user);
    toast.success("Login successful");
    navigate("/", { replace: true });
  };

  return (
    <>
      <section className="flex min-h-[80vh] items-center justify-center bg-[#f7f8fc] px-4 py-12 transition-colors duration-300 dark:bg-gray-950">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-colors duration-300 dark:border-gray-700 dark:bg-gray-900 sm:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-950">
              <LockKeyhole className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Welcome!
            </h1>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Sign in to continue managing your tasks
            </p>
          </div>

          <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`w-full rounded-lg border bg-gray-50 py-3 pr-4 pl-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 dark:focus:bg-gray-800 dark:focus:ring-indigo-950 ${
                    errors.email
                      ? "border-red-400"
                      : "border-gray-200 dark:border-gray-700"
                  }`}
                  {...register("email")}
                />
              </div>

              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className={`w-full rounded-lg border bg-gray-50 py-3 pr-4 pl-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 dark:focus:bg-gray-800 dark:focus:ring-indigo-950 ${
                    errors.password
                      ? "border-red-400"
                      : "border-gray-200 dark:border-gray-700"
                  }`}
                  {...register("password")}
                />
              </div>

              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}

              <div className="mt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="showPassword"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-indigo-600"
                />

                <label
                  htmlFor="showPassword"
                  className="cursor-pointer text-sm text-gray-600 dark:text-gray-400"
                >
                  Show password
                </label>
              </div>
            </div>

            <Btn
              type="submit"
              label="Login"
              btnSize="sm"
              btnStyle="primary"
              className="flex w-full items-center justify-center gap-2 rounded-lg py-3 font-semibold transition hover:bg-indigo-700"
              iconRight={<ArrowRight size={18} />}
            />
          </form>

          <div className="mt-8 border-t border-gray-100 pt-6 text-center dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              New user?👉
              <Link to="/register">
                {" "}
                <Btn
                  label="Register"
                  btnSize="sm"
                  btnStyle="secondary"
                  className="font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
