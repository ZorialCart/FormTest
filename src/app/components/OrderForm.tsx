import { Button, Col, DatePicker, Flex, Form, Input, InputNumber, Radio, Row, Select } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useState } from "react";
import Swal from "sweetalert2";
import { bookList } from "../data/books";

function OrderForm() {
  const [inputTxt, setTxt] = useState<string>('');
  const [inputRad, setRad] = useState<number>(1);
  const { RangePicker } = DatePicker;
  const [form] = Form.useForm(); 

  const isBlocked = inputTxt.trim() === '';

  const options = bookList.map(book => ({
    label: book,
    value: book
  }));

//   const whenChange: InputNumberProps['onChange'] = (value) => {
//     // console.log('cantidad:', value);
//   };

  const sharedProps = {
    min: 1,
    max: 10,
    defaultValue: 1,
    // onChange: whenChange,
    style: { width: 150 },
  };

  const onFinish = (values: string | number) => {
    Swal.fire({
      icon: 'success',
      title: 'Pedido realizado',
      text: 'El pedido se ha realizado correctamente.',
    });
    console.table(values);
  };

 return (
    <section>
      <Row>
        <Col>
          <Form layout="vertical" id='a'  form={form}   
            onFinish={onFinish}>
              <h1>D`eja-vú</h1>
              <h2>BooksStore</h2>
              <h3>Ingresa los datos que se solicitan a continuación para realizar el pedido:</h3>
            <Form.Item label="Nombre de registro:" name='client' messageVariables={{ m: 'El nombre' }} rules={[{ required: true, message: '${m} no puede estar vacio.' }]}>
              <Input
                value={inputTxt}
                placeholder="Ingresa tu nombre"
                onChange={(e) => setTxt(e.target.value)}
              />
            </Form.Item>

            <Form.Item label='Seleccione un libro' name='book'>
              <Select options={options} disabled={isBlocked}/>
            </Form.Item>

            <Form.Item label="Seleccione fecha de entrega:" name='delivery' messageVariables={{ m: 'La fecha' }} rules={[{ required: true, message: '${m} es obligatoria.' }]}>
              <RangePicker style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item label="Método de pago:" name="methodpay" messageVariables={{ m: 'El metodo de pago' }} rules={[{ required: true, message: '${m} es obligatorio.' }]}>
              <Select
                placeholder="Selecciona un método"
                options={[
                  { label: "Tarjeta", value: "card" },
                  { label: "Efectivo", value: "cash" },
                  { label: "Transferencia", value: "transfer" }
                ]}
              />
            </Form.Item>

            <Form.Item label="Cantidad:" name='count' >
              <Flex vertical gap="medium">
                <InputNumber {...sharedProps} placeholder="0" disabled={isBlocked} />
              </Flex>
            </Form.Item>

            <Form.Item label="Domicilio:" name='address' messageVariables={{ m: 'El domicilio' }} rules={[{ required: true, message: '${m} no puede estar vacio.' }]}>
              <TextArea rows={4} disabled={isBlocked} />
            </Form.Item>

            <Form.Item label="Tipo de entrega:"  name='deliverytype' messageVariables={{ m: 'El tipo de entrega' }} rules={[{ required: true, message: '${m} es requerido.' }]}>
              <Radio.Group value={inputRad} onChange={(e) => setRad(e.target.value)}>
                <Radio value={1}>Normal</Radio>
                <Radio value={2}>Express</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item>
              <div style={{ textAlign: 'center', marginTop: 10 }}>
                <Button className='ant-btn-primary' style={{ margin: 10 }} variant="solid"
                 htmlType='submit'
                 >
                  Enviar
                </Button>
                <Button color="default" style={{ margin: 10 }} variant="outlined" onClick={() => form.resetFields()}>
                  Cancelar
                </Button>
              </div>
            </Form.Item>
          </Form>
        </Col>
      </Row>
    </section>
);
}
export default OrderForm;