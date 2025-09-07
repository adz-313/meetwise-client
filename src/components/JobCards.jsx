import React, { useState } from 'react';
import { Collapse, Steps, Typography, Tag, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

const { Title } = Typography;

const JobCardTitle = ({ name, status }) => {
  return (
    <>
      <b>{name}</b>
      {status === "extracting" && <Tag style={{ float: "right" }} color="gold">Extracting</Tag>}
      {status === "transcribing" && <Tag style={{ float: "right" }} color="orange">Transcribing</Tag>}
      {status === "error" && <Tag style={{ float: "right" }} color="red">Error</Tag>}
      {status === "complete" && <Tag style={{ float: "right" }} color="green">Complete</Tag>}
      {status === "uploading" && <Tag style={{ float: "right" }} color="blue">Uploading</Tag>}
    </>
  );
}

function JobCardChildren({ name, uuid, level, date, status }) {

  async function downloadFiles() {
    const url = "http://localhost:8080/download/id/" + uuid + '/name/' + name;

    window.open(url, "_blank");

    // try {
    //   const response = await fetch(url);
    //   if (!response.ok) {
    //     throw new Error(`Response status: ${response.status}`);
    //   }
    //   const blob = await response.blob();
    //   const url2 = window.URL.createObjectURL(blob);
    //   const a = document.createElement('a');
    //   a.href = url2;
    //   a.download = name + "_actionItems.txt";
    //   document.body.appendChild(a);
    //   a.click();
    //   a.remove();
    //   window.URL.revokeObjectURL(url2);

    // } catch (error) {
    //   console.error(error.message);
    // }
  }

  function getDateLabel(level) {
    switch (level) {
      case 0:
        return "Uploaded";
      case 1:
        return "Transcribed";
      case 2:
        return "Extracted";
      case 3:
        return "Completed";
    }
  }

  return (
    <>
      <Steps
        current={level}
        status={status === "error" ? "error" : "process"}
        items={[
          {
            title: level === 0 ? 'Uploading' : 'Uploaded',
          },
          {
            title: level === 1 ? 'Transcribing' : 'Transcribed',
          },
          {
            title: level === 2 ? 'Extracting' : 'Extracted',
          },
          {
            title: 'Complete',
          },
        ]}
      />
      <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between" }}>
        <div>
          <Button disabled={level !== 3} onClick={downloadFiles}>Download</Button>
        </div>
        <div>{getDateLabel(level) + ": " + date}</div>
      </div>
    </>

  );
}



const JobCards = ({ jobs, setJobs }) => {
  async function getData(key) {
    const url = "http://localhost:8080/status/" + key;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      if (result.result == "transcribing") {
        setJobs(jobs => jobs.map(item =>
          item.uuid === key ? { ...item, level: 1, status: "transcribing" } : item
        ));
      }

      if (result.result == "extracting") {
        setJobs(jobs => jobs.map(item =>
          item.uuid === key ? { ...item, level: 2, status: "extracting" } : item
        ));
      }

      if (result.result == "complete") {
        setJobs(jobs => jobs.map(item =>
          item.uuid === key ? { ...item, level: 3, status: "complete" } : item
        ));
      }

      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  const genExtra = (key, jobs) => {
    return (
      <ReloadOutlined
        onClick={(event) => {
          getData(key, jobs);
          event.stopPropagation();
        }}
      />
    );
  };


  function jobToItem(key, job) {
    return {
      key: job.uuid,
      label: <JobCardTitle name={job.name} status={job.status} />,
      children: <JobCardChildren name={job.name} uuid={job.uuid} level={job.level} date={job.date} status={job.status} />,
      extra: genExtra(job.uuid),
    }
  }

  function getItems(jobs) {
    let items = [];
    for (let i = 0; i < jobs.length; i++) {
      items.push(jobToItem(i, jobs[i]));
    }
    return items;
  }

  let k = 0;
  return (
    <>
      {jobs.map(job => <Collapse style={{ marginBottom: "10px" }} key={k + 1} items={[jobToItem(job.uuid, job)]} expandIconPosition="end" />)}
    </>
  );
};
export default JobCards;