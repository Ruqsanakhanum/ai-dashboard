import CSVUpload from "@/components/upload/CSVUpload";
// import DataTable from "../components/charts/DataTable";
import BarChartComponent from "../components/charts/BarChartComponent";
import ChatBox from "../components/chat/ChatBox";

export default function Home() {
  return (
    <main className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center text-black dark:text-white">
        AI Analytics Dashboard
      </h1>

      <div className="border p-4 rounded">
        <CSVUpload />
      </div>

      {/* <div className="border p-4 rounded h-[300px]">
        <DataTable />
      </div> */}
      <div className="border p-4 rounded">
        <BarChartComponent />
      </div>

      <div className="border p-4 rounded">
       <ChatBox />
      </div>
    </main>
  );
}