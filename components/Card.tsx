// app/dashboard/page.tsx
import React from "react";
import DefaultLayout from "@/layouts/DefaultLayout";
import { Card, Statistic, Row, Col } from "antd";
import { TeamOutlined, UserAddOutlined, UsergroupAddOutlined } from "@ant-design/icons";
import CountUp from "react-countup";

interface DashboardCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, color }) => (
  <Card
    variant="borderless" // menggantikan bordered={false}
    hoverable
    style={{
      borderRadius: 16,
      background: color,
      color: "#fff",
      minWidth: 220,
      padding: "20px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
    }}
  >
    <Row align="middle" gutter={16}>
      <Col>{icon}</Col>
      <Col>
        <Statistic
          title={title}
          value={value}
          valueStyle={{ color: "#fff", fontWeight: "bold", fontSize: 28 }}
          formatter={(val) => <CountUp end={Number(val)} duration={1.5} />}
        />
      </Col>
    </Row>
  </Card>
);

const DashboardPage: React.FC = () => {
  const data = [
    {
      title: "Absen",
      value: 12,
      icon: <TeamOutlined style={{ fontSize: 42, color: "#fff" }} />,
      color: "linear-gradient(135deg, #ff7e5f, #feb47b)",
    },
    {
      title: "Mangkir",
      value: 3,
      icon: <UserAddOutlined style={{ fontSize: 42, color: "#fff" }} />,
      color: "linear-gradient(135deg, #f7971e, #ffd200)",
    },
    {
      title: "Jumlah Karyawan",
      value: 50,
      icon: <UsergroupAddOutlined style={{ fontSize: 42, color: "#fff" }} />,
      color: "linear-gradient(135deg, #43cea2, #185a9d)",
    },
  ];

  return (
    <DefaultLayout>
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900">Dashboard</h1>
      <p className="mb-8 text-gray-700 text-lg">
        Statistik absensi karyawan secara real-time.
      </p>

      <Row gutter={[24, 24]}>
        {data.map((item) => (
          <Col key={item.title} xs={24} sm={12} md={8}>
            <DashboardCard
              title={item.title}
              value={item.value}
              icon={item.icon}
              color={item.color}
            />
          </Col>
        ))}
      </Row>
    </DefaultLayout>
  );
};

export default DashboardPage;