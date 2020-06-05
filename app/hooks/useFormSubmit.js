import { useCallback } from 'react';

const useFormSubmit = ({
  values,
  formatValues = (v) => v,
  setSubmitting,
  onSubmit,
  onSubmitSuccess,
  onSubmitFail,
}) => {
  return useCallback(() => {
    setSubmitting && setSubmitting(true);
    onSubmit(formatValues(values))
      .then(onSubmitSuccess)
      .catch((err) => {
        throw JSON.stringify(err);
      })
      .catch(onSubmitFail)
      .finally(() => setSubmitting && setSubmitting(false));
  }, [
    values,
    formatValues,
    setSubmitting,
    onSubmit,
    onSubmitSuccess,
    onSubmitFail,
  ]);
};

export default useFormSubmit;
