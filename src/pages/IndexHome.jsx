import { Button, Card, Col, Form, Row } from "antd";
import React, { useEffect, useState, useRef } from "react";
import {
  FormNumber,
  FormText,
  FormTextArea,
} from "../components/partials/Form";
import axios from "axios";
import { showError, showSuccess } from "../components/partials/Alert";

export default function IndexHome() {
  const [location, setLocation] = useState({ lat: "", long: "" });
  const [loading, setLoading] = useState();
  const [form, setForm] = useState({
    nama: "",
    nik: "",
    keluhan: "",
    alamat: "",
    location: "",
    lat: "",
    long: "",
  });

  const [errors, setErrors] = useState({
    nama: "",
    nik: "",
    keluhan: "",
    alamat: "",
    location: "",
    lat: "",
    long: "",
  });
  const getLocation = () => {
    if (!navigator.geolocation) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, long: longitude });

        const user = { latitude, longitude };
      },
      () => {},
      {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 0,
      },
    );
  };

  const handleChangeForm = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    try {
      let formData = new FormData();
      formData.append("name", form.nama);
      formData.append("keluhan", form.keluhan);
      formData.append("nik", form.nik);
      formData.append("alamat", form.alamat);
      formData.append("lat", location.lat);
      formData.append("long", location.long);
      setLoading(true);
      let response = axios.post(
        "http://127.0.0.1:8000/api/home-care/create",
        formData,
      );
      setLoading(false);

      if (response.data.status) {
        showSuccess(response.data.message);
      }
    } catch (err) {
      showError(err.response.data.message);
      setLoading(false);
    }
  };
  return (
    <div>
      <Card title="Layanan Home Care" style={{ marginTop: 24 }}>
        <Form layout="vertical">
          <Row gutter={24}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <FormText
                label={"Nama"}
                value={form.nama}
                disabled={loading}
                error={errors.nama}
                onChange={(e) => handleChangeForm("nama", e.target.value)}
                rules={[{ required: true }]}
              />
              <FormNumber
                label={"NIK"}
                value={form.nik}
                disabled={loading}
                error={errors.nik}
                onChange={(e) => handleChangeForm("nik", e.value)}
                rules={[{ required: true }]}
              />
              <FormTextArea
                label={"Keluhan"}
                value={form.keluhan}
                disabled={loading}
                error={errors.keluhan}
                onChange={(e) => handleChangeForm("keluhan", e.target.value)}
                rules={[{ required: true }]}
              />
              <FormTextArea
                label={"Alamat"}
                value={form.alamat}
                disabled={loading}
                error={errors.alamat}
                onChange={(e) => handleChangeForm("alamat", e.target.value)}
                rules={[{ required: true }]}
              />
            </Col>
          </Row>
        </Form>
        <Row gutter={[20, 20]}>
          <Button
            style={{
              backgroundColor: "skyblue",
              color: "white",
              marginRight: 10,
            }}
            size="large"
            onClick={getLocation}
          >
            Cari Koordinat
          </Button>
          <Button
            style={{ backgroundColor: "green", color: "white" }}
            size="large"
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </Row>
      </Card>
    </div>
  );
}
