**Project Name: TruOps by TruBoard**  
**Owner:** Shubham Nayak  
**Date:** 18th, January 2026  
**Document Status:** Proposed  
**Links: PRD, MVP**  
---

## **Executive Summary:**

**Renewable energy assets such as solar plants, wind farms, and battery energy storage systems generate thousands of alarms daily through SCADA. Most of these alarms are low-impact, which creates significant negative impact for the operation teams.**

**Due to alarm overload,** critical faults such as **inverter trips, wind turbine misalignment and battery cooling failures are identified late,** resulting in **downtime**, reduced **Performance Ratio which causes direct revenue loss.**

This project proposes the introduction of a **Priority Alarm & Smart Ticketing module** that **unifies and simplifies** alarms across different **asset types, prioritizes them based on operational and financial impact,** and shows **high-priority alarms at the top** with **action to be taken.**

The **goal is to reduce missed critical events**, improve **operational response times** and **improve asset performance** and **revenues**.

---

## **Project Objectives:**

The primary objectives of this initiative are:

* **Reduce** **missed critical alarms** by 40%  
* **Reduce** **MTTR** by 50%  
* **Improve solar PR, wind & BESS availability**  
* **Reduce operator alarm fatigue**   
* **Improve** and **Unify** **alarm handling and severity classification** across **asset types**  
* Enable **faster and more consistent maintenance r**esponse through automation

---

## **Project Scope:**

### **In Scope:**

* **Include alarm and event data** from SCADA   
* **Normalization of alarms across solar, wind, and BESS assets**  
* **Model for alarm prioritization** using severity, frequency and impact scores  
* **Increase action taking through** alarm **grouping and deduplication**  
* **Automatic ticket creation for high-priority alarms**  
* **Operator dashboard for viewing and acting on prioritized alarms**  
* **Tracking ticket and response times**

### **Out of Scope:**

* SCADA hardware configuration  
* Low-level electrical diagnostics  
* Maintenance scheduling  
* Mobile app  
* Billings Workflow

---

## **Business Requirements:**

| Priority | Criticality | Requirement Description |
| ----- | :---: | ----- |
| BR-01 | High | The system **must include alarm and event data** from multiple asset types (solar, wind, BESS) via API and data pipelines. |
| BR-02 | High | The system **must normalize raw alarms data into a unified alarm schema** with standardized severity, category, and metadata. |
| BR-03 | High | The system **must prioritize alarms based on severity,** history, and estimated PR impact. |
| BR-04 | High | The system **must group duplicate or repetitive alarms** to reduce operator overload. |
| BR-05 | Medium | The system **must automatically create maintenance tickets for alarms** classified as critical. |
| BR-06 | Medium | The system **must display estimated performance** or availability impact **for high-priority alarms.** |
| BR-07 | Medium | The **system must allow operators to acknowledge, assign, and track alarm-related tickets.** |
| BR-08 | Low | The system **should support filtering alarms by asset type, severity, and status.** |

---

## **Stakeholders:**

| Role | Responsibility |
| :---- | :---- |
| **Head of Operations** | Own asset performance and uptime |
| **Control Room Operator** | Monitor alarm and initiates action |
| **Field Technician** | Resolve assigned maintenance tickets |
| **Asset Owners**  | Tracks PR and revenue |
| **Product Manager** | Defines requirements and success metrics |
| **Design and Engineering** | Build and maintain the product |

---

## **Project Constraints:**

* SCADA systems vary across customers and asset types  
* Alarm data quality and naming may differ  
* Historical data availability can impact accuracy  
* Operator and changes adoption may be limited  
* SLA requirements be different by asset type  
* Technician availability also constrain response times

---

## **Cost–Benefit Analysis:**

| Costs | Benefits |
| :---- | :---- |
| **Engineering development effort** | Reduced revenue loss due to faster fault resolution |
| **Model development and tuning** | Improved PR and asset availability |
| **Data integration and testing** | Lower operational overhead for alarm handling |
| **Customer onboarding and training** | Reduced technician dispatch for non-critical issues |

---

## **Success Metrics:**

* Reduction in total alarms handled manually  
* Reduction in MTTR  
* PR improvement  
* Number of critical alarms auto-converted to tickets  
* Operator response time to critical events  
* SLA rate

