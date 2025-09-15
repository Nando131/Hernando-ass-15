"use client";

import { useState } from "react";
import { Layout, Menu, ConfigProvider, theme, Button } from "antd";
import {
  HomeOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
  MoonOutlined,
  SunOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content, Footer } = Layout;

export default function HomePage() {
  const [isDark, setIsDark] = useState(true);

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: "#1677ff",
          borderRadius: 8,
          fontSize: 16,
        },
      }}
    >
      <Layout style={{ minHeight: "100vh" }}>
        {/* Sider */}
        <Sider
          breakpoint="lg"
          collapsedWidth="0"
          style={{
            background: isDark ? "#0d1117" : "#fff",
            borderRight: isDark ? "1px solid #30363d" : "1px solid #ddd",
          }}
        >
          <div
            style={{
              height: 64,
              margin: 16,
              background: "#1677ff",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              color: "#fff",
              fontSize: 18,
            }}
          >
            MyLogo
          </div>

          <Menu
            theme={isDark ? "dark" : "light"}
            mode="inline"
            defaultSelectedKeys={["1"]}
            items={[
              { key: "1", icon: <HomeOutlined />, label: "Home" },
              { key: "2", icon: <InfoCircleOutlined />, label: "About" },
              { key: "3", icon: <PhoneOutlined />, label: "Contact" },
            ]}
          />
        </Sider>

        {/* Main Layout */}
        <Layout>
          {/* Header */}
          <Header
            style={{
              background: isDark ? "#161b22" : "#f5f5f5",
              padding: "0 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: isDark ? "1px solid #30363d" : "1px solid #ddd",
            }}
          >
            <h1
              style={{
                color: isDark ? "#fff" : "#000",
                margin: 0,
                fontSize: 22,
              }}
            >
              {isDark ? "Dark Themed Website" : "Light Themed Website"}
            </h1>

            {/* Toggle Theme Button */}
            <Button
              type="primary"
              shape="round"
              icon={isDark ? <SunOutlined /> : <MoonOutlined />}
              onClick={() => setIsDark(!isDark)}
            >
              {isDark ? "Light Mode" : "Dark Mode"}
            </Button>
          </Header>

          {/* Content */}
          <Content
            style={{
              margin: "24px",
              padding: "24px",
              background: isDark ? "#1c2128" : "#fff",
              borderRadius: 12,
              minHeight: "70vh",
              transition: "all 0.3s ease",
            }}
          >
            <h2 style={{ color: isDark ? "#fff" : "#000" }}>
              {isDark ? "Welcome to the Dark Side 🌙" : "Welcome to the Light Side ☀️"}
            </h2>
            <p style={{ color: isDark ? "#aaa" : "#555" }}>
              This is the content area. Toggle between dark and light theme
              easily with the button above.
            </p>
          </Content>

          {/* Footer */}
          <Footer
            style={{
              textAlign: "center",
              background: isDark ? "#0d1117" : "#f5f5f5",
              borderTop: isDark ? "1px solid #30363d" : "1px solid #ddd",
              color: isDark ? "#888" : "#555",
            }}
          >
            ©2025 Created by Hernando | {isDark ? "Dark Mode" : "Light Mode"} UI
          </Footer>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
