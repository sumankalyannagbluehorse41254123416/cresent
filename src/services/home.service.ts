import axiosInterceptorInstance from ".";

export const fetchHomeData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchBannerImageData = async () => {
    const response = await axiosInterceptorInstance.get(`/banner/fetch-all-banner`);
    return response.data
}

export const fetchFooterData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchSubscribeForm = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/form/fields/${uid}`);
    return response.data
}


export const submitSubscribeFormData = async ( uid: string, data: Record<string, string> ) => {
    const res = await axiosInterceptorInstance.post(`/form/submit/${uid}`,  data );
    return res.data;  
};