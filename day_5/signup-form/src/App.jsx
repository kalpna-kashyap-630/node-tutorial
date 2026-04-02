import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import './App.css'
import SubmitLoader from '../loader';

function App() {

  const form = useForm();
  const { register, handleSubmit, formState, reset } = form;
  const { errors, isSubmitting } = formState;

  const onSubmit = (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('form submitted', data);

        toast.success("You are logged in successfully!", {
          position: "top-left",
          theme: "dark",
          autoClose: 3000,
        });

        reset();

        resolve();
      }, 3000);
    });
  };

  return (
    <center>
      <div className="div">
        <h2>Signup Form</h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>

          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              placeholder="Enter Name"
              {...register("username", {
                required: "Username is required"
              })}
            />
            <p className="error">{errors.username?.message}</p>
          </div>

          <br />

          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", {
                required: "Password is required"
              })}
            />
            <p className="error">{errors.password?.message}</p>
          </div>

          <br />

          <div className="form-group">
            <label>Email:</label>
            <input
              type="text"
              placeholder="Enter Email"
              {...register("email", {
                required: "Email is required"
              })}
            />
            <p className="error">{errors.email?.message}</p>
          </div>

          <br />

          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="text"
              placeholder="Enter Phone Number"
              {...register("number", {
                required: "Phone number is required"
              })}
            />
            <p className="error">{errors.number?.message}</p>
          </div>

          <br />

          <button
            type="submit"
            disabled={isSubmitting}
            className="py-2 px-5 mt-5 border-2 border-gray-500 rounded"
          >
            {isSubmitting ? (
            
             <div >
              <span> Submitting...</span>
                <SubmitLoader loading={isSubmitting} /></div>  
               
            
            ) : (
              'Submit'
            )}
          </button>

        </form>
      </div>
    </center>
  );
}

export default App;
