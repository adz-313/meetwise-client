import React from 'react';
import { InboxOutlined } from '@ant-design/icons';
import { message, Upload } from 'antd';

const { Dragger } = Upload;

const Uploader = ({ jobs, setJobs }) => {
  const props = {
    name: 'audioFile',
    multiple: true,
    action: 'http://localhost:8080/upload',
    onChange(info) {
      const { status } = info.file;
      if (status === 'done') {
        message.success(`${info.file.name} file uploaded successfully.`);
        const job = {
          name: info.file.name,
          level: 0, 
          date: '07-09-25',
          status: "uploading",
          uuid: info.file.response.process_id
        };
        setJobs(jobs => [job, ...jobs]);
      } else if (status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
        setJobs(jobs => [{ name: info.file.name, level: 0, date: '07-09-25', status: "error" }, ...jobs]);
      }
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files);
    },
  };

  return (
    <Dragger {...props} >
      <p className="ant-upload-drag-icon">
        <InboxOutlined />
      </p>
      <p className="ant-upload-text">Click or drag file to this area to upload</p>
      <p className="ant-upload-hint">
        Support for a single or bulk upload. Strictly prohibited from uploading company data or other
        banned files.
      </p>
    </Dragger>
  );
}

export default Uploader;