import axiosInterceptorInstance from ".";

export const fetchBannerData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchLocationData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchNetworkData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchCurrentOpeningData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchBannerCrescent = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchContactUsData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}