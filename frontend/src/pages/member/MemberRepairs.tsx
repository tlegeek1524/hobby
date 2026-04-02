import { useState } from "react";
import {
  Card,
  Typography,
  Space,
  Tag,
  Input,
  Button,
  Form,
  Select,
  DatePicker,
  Row,
  Col,
  Badge,
  Progress,
  Divider,
} from "antd";
import {
  PlusOutlined,
  ClockCircleOutlined,
  ToolOutlined,
  MessageOutlined,
  FileImageOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;
const { TextArea } = Input;

const MemberRepairs = () => {
  const [repairs] = useState([
    {
      id: 1,
      topic: "ก๊อกน้ำรั่วในห้องน้ำ",
      category: "ประปา",
      date: "25 มี.ค. 2026",
      status: "Finish",
      color: "green",
    },
    {
      id: 2,
      topic: "แอร์ไม่เย็น",
      category: "เครื่องปรับอากาศ",
      date: "02 เม.ย. 2026",
      status: "Pending",
      color: "orange",
    },
  ]);

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <Row gutter={[24, 24]}>
        {/* NEW REPAIR FORM */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <Title level={4} style={{ margin: 0 }}>
                <PlusOutlined style={{ color: "#2563eb", marginRight: 12 }} />{" "}
                แจ้งความประสงค์ซ่อมใหม่
              </Title>
            }
            variant="borderless"
            style={{ borderRadius: 20 }}
          >
            <Form layout="vertical" initialValues={{ urgency: "Normal" }}>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="วันที่พบปัญหา" name="date">
                    <DatePicker style={{ width: "100%", borderRadius: 10 }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="ระดับความเร่งด่วน" name="urgency">
                    <Select style={{ borderRadius: 10 }}>
                      <Select.Option value="Normal">ปานกลาง</Select.Option>
                      <Select.Option value="High">
                        <span style={{ color: "red" }}>เร่งด่วนที่สุด</span>
                      </Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="เลือกหมวดหมู่ปัญหา" name="category">
                <Select style={{ borderRadius: 10 }}>
                  <Select.Option value="1">ระบบไฟฟ้า</Select.Option>
                  <Select.Option value="2">ระบบประปา</Select.Option>
                  <Select.Option value="3">เครื่องปรับอากาศ</Select.Option>
                  <Select.Option value="4">
                    โครงสร้าง/เฟอร์นิเจอร์
                  </Select.Option>
                </Select>
              </Form.Item>

              <Form.Item label="อธิบายอาการชำรุดเพิ่มเติม" name="desc">
                <TextArea
                  rows={4}
                  placeholder="รายละเอียดเช่น แอร์มีเสียงดังหึ่งๆ, ก๊อกห้องน้ำปิดไม่สนิท..."
                  style={{ borderRadius: 10 }}
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 0 }}>
                <Button
                  type="primary"
                  size="large"
                  block
                  icon={<ToolOutlined />}
                  style={{ height: 50, borderRadius: 12 }}
                >
                  ส่งคำร้องแจ้งซ่อม
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* STATUS TRACKING */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <Title level={4} style={{ margin: 0 }}>
                <ClockCircleOutlined
                  style={{ color: "#2563eb", marginRight: 12 }}
                />{" "}
                ติดตามสถานะงานซ่อม
              </Title>
            }
            variant="borderless"
            style={{ borderRadius: 20 }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {repairs.map((r) => (
                <Card
                  key={r.id}
                  size="small"
                  style={{
                    borderRadius: 16,
                    border: "1px solid #f1f5f9",
                    background: "#f8fafc",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <Space orientation="vertical" size={2}>
                      <Text strong style={{ fontSize: 16 }}>
                        {r.topic}
                      </Text>
                      <Space orientation="horizontal">
                        <Tag color="geekblue" variant="filled">#{r.category}</Tag>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          ID: #{r.id}
                        </Text>
                      </Space>
                    </Space>
                    <Badge
                      status={r.status === "Finish" ? "success" : "processing"}
                      text={r.status}
                      style={{
                        background: "white",
                        padding: "4px 12px",
                        borderRadius: 99,
                        border: "1px solid #f1f5f9",
                        fontWeight: 600,
                      }}
                    />
                  </div>

                  <Divider style={{ margin: "12px 0" }} />

                  <Space orientation="vertical" style={{ width: "100%" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        <ClockCircleOutlined /> แจ้งเมื่อ: {r.date}
                      </Text>
                      <Space orientation="horizontal">
                        <Button
                          type="link"
                          size="small"
                          icon={<FileImageOutlined />}
                        >
                          ดูรูป
                        </Button>
                        <Button
                          type="link"
                          size="small"
                          icon={<MessageOutlined />}
                        >
                          แชท
                        </Button>
                      </Space>
                    </div>

                    {r.status === "Pending" && (
                      <div style={{ marginTop: 12 }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: 4,
                          }}
                        >
                          <Text style={{ fontSize: 12 }} strong>
                            ความคืบหน้า (65%)
                          </Text>
                          <Text type="secondary" style={{ fontSize: 11 }}>
                            ช่างรับงานแล้ว
                          </Text>
                        </div>
                        <Progress
                          percent={65}
                          strokeColor="#2563eb"
                          showInfo={false}
                          size="small"
                        />
                        <div
                          style={{
                            marginTop: 8,
                            background: "#fff",
                            padding: 8,
                            borderRadius: 8,
                            border: "1px solid #fed7aa",
                          }}
                        >
                          <Text type="warning" style={{ fontSize: 12 }}>
                            <InfoCircleOutlined /> ช่างสมชาย มีกำหนดการเข้า
                            14:00 น. วันนี้
                          </Text>
                        </div>
                      </div>
                    )}
                  </Space>
                </Card>
              ))}
            </div>

            <div
              style={{
                marginTop: 24,
                padding: 16,
                background: "#f0faff",
                borderRadius: 16,
                textAlign: "center",
              }}
            >
              <Text type="secondary">
                หากเกิน 24 ชม. ไม่มีการตอบรับ กรุณาแจ้งที่ฝ่ายสำนักงาน
              </Text>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default MemberRepairs;
