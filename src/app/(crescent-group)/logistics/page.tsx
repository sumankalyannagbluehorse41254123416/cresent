import LogisticsTable from '@/components/LogisticsTable';
import { fetchLogisticsData } from '@/services/crescent-group.service';


export default async function Page() {
  let pageData;
  try {
    const response = await fetchLogisticsData("71df84ae-5a8d-4f8c-8d10-232363ee892d");
    pageData = response.pagedata;
  } catch (error) {
    console.error("Error fetching logistics data:", error);
  }


  return <LogisticsTable pageData={pageData} />;
}