import { ErrorMessage, Field, Form, Formik } from "formik";
import { VscEye, VscEyeClosed } from "react-icons/vsc";
import * as Yup from "yup";
import supabase from "../supabase";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useUser } from "../store";
import { useState } from "react";
const ResetPassword = () => {
  const [showPass, setShowPass] = useState(false);
  const { email } = useUser();
  const { setUserEmail } = useUser();
  const navigate = useNavigate();
  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });
  const handleSubmit = async (values) => {
    setUserEmail(values.email);
    const { data, error } = await supabase.auth.updateUser(
      {
        email: email,
        password: values.password,
      },
      {
        redirectTo: "http://localhost:5173/",
      },
    );
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("password reset successfully! Please login with your new password!");
    navigate("/");
  };
  return (
    <div className="w-full font-inter h-dvh bg-[url('/imgs/regBg.png')] bg-center bg-cover size-full justify-center items-center text-gray-900">
      <div className="container w-full h-full flex items-center justify-center">
        <Formik
          initialValues={{ password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="lg:w-[40%] bg-white border p-5 rounded-lg shadow-lg">
            <div className="w-full flex flex-col items-center justify-center">
              <img src="/imgs/logoCap.png" alt="logo" />
              <h1 className="text-3xl font-bold mb-5 uppercase text-center pb-3">
                Reset password
              </h1>
            </div>
            <div className="w-full py-1 flex flex-col gap-3 justify-center items-center">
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
                Send
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default ResetPassword;
