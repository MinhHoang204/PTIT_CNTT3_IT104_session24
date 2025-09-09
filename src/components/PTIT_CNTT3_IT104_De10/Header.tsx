import { Typography } from "antd";
import { BookOutlined } from "@ant-design/icons";

const { Title } = Typography;

const Header = () => {
  return (
    <div style={{ textAlign: "center", marginBottom: 20 }}>
      <Title level={2}>
        <BookOutlined /> Quản Lý Liên Hệ
      </Title>
    </div>
  );
};
export default Header;
