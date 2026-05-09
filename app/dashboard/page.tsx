"use client";

import React, { useState, useEffect } from "react";
import DefaultLayout from "@/layouts/DefaultLayout";
import { Card, Statistic, Row, Col, Progress } from "antd";
import { TeamOutlined, UserAddOutlined, UsergroupAddOutlined } from "@ant-design/icons";
import CountUp from "react-countup";
import ResponsiveTable, { Column } from "@/components/ResponsiveTable";
import { getApi, getApiSingle } from "@/services/get.api.service";

// ------------------ Card Component ------------------
interface DashboardCardProps {
  title: string;
  value: number;
percent?: number;
  icon: React.ReactNode;
  color: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  percent,
  icon,
  color,
}) => (
  <Card
    hoverable
    bodyStyle={{ padding: "14px" }}
    style={{
      borderRadius: 14,
      background: color,
      border: "none",
      color: "#fff",
      boxShadow: "0 6px 14px rgba(0,0,0,0.1)",
    }}
  >
    <div className="flex items-center justify-between">
      
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <div className="text-3xl flex items-center justify-center text-white">
          {icon}
        </div>

        <div>
          <Statistic
            title={
              <span style={{ color: "#fff", fontSize: 13 }}>
                {title}
              </span>
            }
            value={value}
            valueStyle={{
              color: "#fff",
              fontWeight: 700,
              fontSize: 24,
            }}
            formatter={(val) => (
              <CountUp
                end={Number(val)}
                duration={1.2}
                separator=","
              />
            )}
          />

          {/* <div
            style={{
              color: "#fff",
              fontSize: 13,
              marginTop: 4,
              opacity: 0.9,
            }}
          >
            {(percent ?? 0).toFixed(1)}%
          </div> */}
        </div>
      </div>

      {/* RIGHT CIRCLE */}
 {title !== "Jumlah Karyawan" && (
  <Progress
    type="circle"
    percent={Number((percent ?? 0).toFixed(0))}
    width={60}
    strokeColor="#fff"
    trailColor="rgba(255,255,255,0.2)"
    format={(p) => (
      <span style={{ color: "#fff", fontSize: 12 }}>
        {p}%
      </span>
    )}
  />
)}  
    </div>
  </Card>
);

// ------------------ Employee Interface ------------------
export interface Employee {
  id: number;
  name: string;
  nik: string;
  devision: string;
  time_in: string;
  time_out: string;
}

// ------------------ Table Columns ------------------
const columns: Column<Employee>[] = [
  { key: "name", label: "Nama" },
  { key: "devision", label: "Divisi" },
  { key: "nik", label: "NIK" },
  { key: "time_in", label: "Check In" },
  { key: "time_out", label: "Check Out" },
];

// ------------------ Dashboard Page ------------------
export default function DashboardPage() {
  const [data, setData] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
const [cardsData, setCardsData] = useState([
  {
    title: "Absen",
    value: 0,
    percent: 0,
    icon: <TeamOutlined />,
    color: "linear-gradient(135deg,#ff7e5f,#feb47b)",
  },
  {
    title: "Mangkir",
    value: 0,
    percent: 0,
    icon: <UserAddOutlined />,
    color: "linear-gradient(135deg,#f7971e,#ffd200)",
  },
  {
    title: "Jumlah Karyawan",
    value: 0,
    // percent: 100,
    icon: <UsergroupAddOutlined />,
    color: "linear-gradient(135deg,#43cea2,#185a9d)",
  },
]);

  // default start/end date
  const [fromDate, setFromDate] = useState("2026-03-24");
  const [toDate, setToDate] = useState("2026-03-31");

  const dummyData: Employee[] = [
    { id: 1, name: "Alice", nik: "EMP001", devision: "HR", time_in: "2026-03-31", time_out: "17:00" },
  ];

  // ------------------ Fetch Cards Data ------------------
const fetchDashboardCards = async () => {
  try {
    const res = await getApiSingle<{
      succeeded: boolean;
      data: {
        count_user: number;
        count_user_absen: number;
        count_user_not_absen: number;
      };
      errors: string[];
    }>("http://localhost:5000/api/Users/Dashboard");

    if (res?.succeeded && res.data) {
      const d = res.data;
     setCardsData([
  {
    title: "Absen",
    value: d.count_user_absen,
    percent :d.count_user_absen/ d.count_user *100,
    icon: <TeamOutlined />,
    color: "linear-gradient(135deg,#ff7e5f,#feb47b)"
  },
  {
    title: "Mangkir",
    value: d.count_user_not_absen,
    percent: d.count_user_not_absen/ d.count_user *100,
    icon: <UserAddOutlined />,
    color: "linear-gradient(135deg,#f7971e,#ffd200)"
  },
  {
    title: "Jumlah Karyawan",
    value: d.count_user,
        percent:d.count_user/ d.count_user *100,
    icon: <UsergroupAddOutlined />,
    color: "linear-gradient(135deg,#43cea2,#185a9d)"
  }
]);
    }
  } catch (err) {
    console.error("Failed to fetch dashboard cards:", err);
  }
};

  // ------------------ Fetch Attendance ------------------
  const fetchAttendance = async (start?: string, end?: string) => {
    setLoading(true);
    try {
      const res = await getApi<Employee>("http://localhost:5000/api/UserAbsens", {
        pageNumber: 1,
        pageSize: 10,
        fromDate: start || fromDate,
        toDate: end || toDate,
      });
      setData(res.data.length ? res.data : dummyData);
    } catch (err) {
      console.error(err);
      setData(dummyData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardCards();
    fetchAttendance();
  }, []);

  return (
    <DefaultLayout>
      <div className="space-y-4 max-h-[80vh] overflow-y-auto overflow-x-hidden">
        {/* Header */}
        <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-700">Dashboard</h1>
        </div>

        {/* Statistic Cards */}
        <Row gutter={[12, 12]}>
          {cardsData.map((item) => (
            <Col key={item.title} xs={24} sm={12} md={8}>
              <DashboardCard title={item.title} value={item.value} percent={item.percent} icon={item.icon} color={item.color} />
            </Col>
          ))}
        </Row>

        {/* Absensi Table */}
        <Card
          title={<h2 className="text-base sm:text-lg font-semibold text-gray-800">Absensi Karyawan</h2>}
          bordered={false}
          className="rounded-lg shadow-sm"
          bodyStyle={{ padding: "0.5rem" }}
        >
          <div className="overflow-x-auto">
            <ResponsiveTable<Employee>
              columns={columns}
              data={data}
              pageSize={5}
              showAdd={false}
              showDateFilter={true}
              dateKey="time_in"
              onDateChange={(start, end) => {
                setFromDate(start);
                setToDate(end);
                fetchAttendance(start, end);
              }}
            />
          </div>
        </Card>
      </div>
    </DefaultLayout>
  );
}