import axiosInterceptorInstance from ".";

export const fetchJobForm = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/form/fields/${uid}`);
    return response.data
}


export const submitJobFormData = async ( formId: string, data: Record<string, string> ) => {
    const res = await axiosInterceptorInstance.post(`/form/submit/${formId}`,  data );
    return res.data;  
};