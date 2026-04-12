import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import supabase from "../supabase";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useUser } from "../store";
import { useState } from "react";
import { VscEye, VscEyeClosed } from "react-icons/vsc";

const LoginPage = () => {
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const { setToken, token } = useUser();
  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });
  const handleSubmit = async (values) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      console.log(error);
      toast.error(error.message);
    }
    if (data?.user) {
      console.log(data);
      setToken(data?.session?.access_token);
      values.rememberMe
        ? localStorage.setItem("sessionTkn", JSON.stringify(token))
        : sessionStorage.setItem("sessionTkn", JSON.stringify(token));
      toast.success("Login successful!");
      navigate("/home");
    }
  };

  return (
    <div className="w-full font-inter h-dvh bg-[url('/imgs/regBg.png')] bg-center bg-cover size-full justify-center items-center text-gray-900">
      <div className="container w-full h-full flex items-center justify-center">
        <Formik
          initialValues={{ email: "", password: "", rememberMe: false }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="lg:w-[40%] bg-white border p-5 rounded-lg shadow-lg">
            <div className="w-full flex flex-col items-center justify-center">
              <img src="/imgs/logoCap.png" alt="logo" />
              <h1 className="text-3xl font-bold mb-5 uppercase text-center pb-3">
                Login
              </h1>
            </div>
            <div className="w-full py-1 flex flex-col gap-3 justify-center items-center">
              <div className="w-full flex flex-col gap-1">
                <Field
                  name="email"
                  placeholder="Enter your email..."
                  className="w-full border p-2 rounded-lg focus:outline-none focus:border-0 focus:ring-2 focus:ring-firstOrange cursor-pointer"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
              <div className="w-full flex flex-col gap-1">
                <div className="relative w-full h-fit">
                  <Field
                    type={showPass ? "text" : "password"}
                    name="password"
                    placeholder="Enter your new password..."
                    className="w-full border p-2 rounded-lg focus:outline-none focus:border-0 focus:ring-2 focus:ring-firstOrange cursor-pointer"
                  />
                  {showPass ? (
                    <VscEye
                      onClick={() => {
                        setShowPass(!showPass);
                      }}
                      className="absolute top-1/2 right-2 -translate-y-1/2 z-30 cursor-pointer text-2xl"
                    />
                  ) : (
                    <VscEyeClosed
                      onClick={() => {
                        setShowPass(!showPass);
                      }}
                      className="absolute top-1/2 right-2 -translate-y-1/2 z-30 cursor-pointer text-2xl"
                    />
                  )}
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-firstOrange cursor-pointer text-white p-2 rounded-lg hover:bg-firstOrange/90 duration-200 transition-colors"
              >
                Login
              </button>
              <div className="w-full flex justify-between items-center">
                <label
                  htmlFor="remMe"
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Field
                    id="remMe"
                    type="checkbox"
                    name="rememberMe"
                    className="checkbox bg-firstOrange w-4.5 h-4.5 rounded-none text-2xl"
                  />
                  remember me
                </label>
                <Link
                  to="/forgot-password"
                  className="w-fit text-center underline cursor-pointer text-firstOrange rounded-lg transition-colors"
                >
                  forgot password?
                </Link>
              </div>
              <div className="w-full justify-center items-center flex py-3">
                <span className="w-full bg-gray-900 h-px relative">
                  <span className="absolute top-1/2 left-1/2 -translate-1/2 bg-white text-gray-900 text-sm px-2">
                    you do not have an account?
                  </span>
                </span>
              </div>
              <Link
                to="/signup"
                className="w-full text-center bg-gray-900 cursor-pointer text-white p-2 rounded-lg hover:bg-gray-900/90 duration-200 transition-colors"
              >
                Sign up
              </Link>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default LoginPage;
