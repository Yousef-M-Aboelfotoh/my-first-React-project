import { useState } from "react";
let nextId = 5;
export default function UseStateArray() {
  let [devices, setDevices] = useState([
    { id: 1, name: "iphone" },
    { id: 2, name: "samsung" },
    { id: 3, name: "mac" },
    { id: 4, name: "windows" },
  ]);
  let [deviceNameInput, setDeviceNameInput] = useState("");
  let deviceList = devices.map((device) => {
    return (
      <li key={device.id}>
        {device.name}{" "}
        <button
          onClick={() => {
            handleDeleteClick(device.id);
          }}
        >
          del
        </button>
        <button
          onClick={() => {
            handleEditClick(device.id);
          }}
        >
          Edit
        </button>
      </li>
    );
  });

  function handleDeviceAdd(e) {
    // console.log(nextId);
    // console.log(deviceNameInput);
    // let newDevices = [...devices];
    // newDevices.push(deviceNameInput);
    // setDevices(newDevices);
    setDevices([...devices, { id: nextId, name: deviceNameInput }]);
    nextId = nextId + 1;
    setDeviceNameInput("");
  }
  function handleDeleteClick(e) {
    let newDeletedList = [...devices].filter(function (device) {
      return device.id !== e;
    });
    // newDeletedList.splice(e - 1, 1);
    console.log(newDeletedList);
    setDevices(newDeletedList);
  }
  function handleEditClick(id) {
    let newValue = prompt();
    if (newValue) {
      let newUpdatedList = [...devices].map((device) => {
        return device.id === id
          ? { id: id, name: newValue != "" ? newValue : device.name }
          : device;
      });
      setDevices(newUpdatedList);
      setDeviceNameInput("");
    }
  }

  return (
    <div>
      <ul>{deviceList}</ul>
      <div>
        <input
          type="text"
          value={deviceNameInput}
          onChange={(e) => {
            setDeviceNameInput(e.target.value);
          }}
        />
        <button type="text" onClick={handleDeviceAdd}>
          add
        </button>
      </div>
    </div>
  );
}
