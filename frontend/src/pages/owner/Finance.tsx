import React from "react";
import { Card, Row, Col, Statistic, Typography, Space } from "antd";
import { ArrowUp, Wallet } from "lucide-react";

const { Text } = Typography;

const Finance: React.FC = () => (
  <div
    className="animate-fade-in"
    style={{ display: "flex", flexDirection: "column", gap: 24 }}
  >
    <Row gutter={[24, 24]}>
      <Col xs={24} md={12}>
        <Card
          variant="borderless"
          style={{
            background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
            color: "white",
            borderRadius: 12,
            boxShadow: "0 10px 30px rgba(37,99,235,0.15)",
          }}
        >
          <Statistic
            title={
              <Text style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
                รายได้รวมเดือนนี้
              </Text>
            }
            value={245600}
            prefix="฿"
            styles={{ content: { color: "white", fontSize: 36, fontWeight: 800 } }}
          />
          <div
            style={{
              marginTop: 16,
              background: "rgba(255,255,255,0.1)",
              padding: "8px 12px",
              borderRadius: 8,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
            }}
          >
            <ArrowUp size={14} /> เติบโต 12% จากเดือนที่แล้ว
          </div>
        </Card>
      </Col>

      <Col xs={24} md={12}>
        <Card
          title={
            <Space orientation="horizontal">
              <Wallet size={18} style={{ color: "#2563eb" }} /> รายจ่ายคงค้าง
              (Maintenance)
            </Space>
          }
          variant="borderless"
          style={{ borderRadius: 12 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #f1f5f9",
                paddingBottom: 12,
              }}
            >
              <Text type="secondary">ค่าน้ำ-ไฟส่วนกลาง</Text>
              <Text strong>฿12,400</Text>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #f1f5f9",
                paddingBottom: 12,
              }}
            >
              <Text type="secondary">ค่าจ้างแม่บ้าน-รปภ.</Text>
              <Text strong>฿25,000</Text>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingTop: 8,
              }}
            >
              <Text strong>สรุปยอดรายจ่าย</Text>
              <Text strong type="danger" style={{ fontSize: 18 }}>
                ฿37,400
              </Text>
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  </div>
);

export default Finance;
