import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";

export default function App() {
  const theSchema = Yup.object({
    Username: Yup.string()
      .min(4, "Username must be at least 6 characters")
      .matches(/^[A-Z]/, "First letter must be capitalized")
      .required(),
    Email: Yup.string().email("Invalid email").required(),
    Password: Yup.string()
      .min(8, "Minimum 8 characters")
      .matches(/(.*[A-Z]){1,}/, "Must have 1 uppercase letters")
      .matches(/[0-9]/, "Must contain a number")
      .matches(/[!@#$%^&*(),.?":{}|<>]/, "Must contain a special character")
      .required(),
  });

  const registeration = (values, { resetForm }) => {
    localStorage.setItem(values.Username, JSON.stringify(values));
    console.log(values);
    resetForm();
  };

  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <Formik
        validationSchema={theSchema}
        onSubmit={registeration}
        initialValues={{ Username: "", Email: "", Password: "" }}
      >
        <Form className="fieldset bg-gray-800 border-base-300 rounded-box w-xl border p-4 flex flex-col gap-5">
          <legend className="fieldset-legend">Register</legend>

          <label className="label" htmlFor="Uname">
            Name
          </label>
          <Field
            name="Username"
            id="Uname"
            type="text"
            className="input w-full"
            placeholder="name"
          />
          <ErrorMessage
            component={"p"}
            className="text-red-500"
            name="Username"
          />

          <label className="label" htmlFor="Umail">
            Email
          </label>
          <Field
            name="Email"
            id="Umail"
            type="email"
            className="input w-full"
            placeholder="Email"
          />
          <ErrorMessage component={"p"} className="text-red-500" name="Email" />

          <label className="label" htmlFor="Upass">
            Password
          </label>
          <Field
            name="Password"
            id="Upass"
            type="password"
            className="input w-full"
            placeholder="Password"
          />
          <ErrorMessage
            component={"p"}
            className="text-red-500"
            name="Password"
          />

          <button type="submit" className="btn btn-info mt-4 text-2xl">
            Register
          </button>
        </Form>
      </Formik>
    </div>
  );
}
