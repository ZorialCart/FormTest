import { Col, Row } from "antd";
import avatar from "./assets/books.jpg"
import OrderForm from "./app/components/OrderForm";

function App() {
return (
    <div className="container-fluid">
      <Row>
        <Col xs={24} md={12}>
          <img src={avatar} alt="book" id="flower"/>
        </Col>
        <Col xs={24} md={12}>
          <OrderForm />
        </Col>
      </Row>
    </div>
  );
}

export default App;
