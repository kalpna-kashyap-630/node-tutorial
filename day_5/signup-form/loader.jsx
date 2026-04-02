import { TailSpin } from 'react-loader-spinner';

function SubmitLoader() {
  return (
    <TailSpin
      height="18"
      width="18"
      color="#ffffff"
      ariaLabel="loading"
    />
  );
}

export default SubmitLoader;
