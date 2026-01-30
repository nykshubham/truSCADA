# **Alarm Grouping & Deduplication Dashboard**

## **Problem Statement**

**SCADA monitors generate high volumes of raw alarms** such as:

* Communication loss (repeating every few seconds)  
* Voltage fluctuations  
* Temporary sensor mismatches  
* String underperformance  
* Repeated inverter heartbeat drops

**Operators manually view all these.**

The result is:

* Alarm overload  
* Missed high-priority events  
* Delayed fault response  
* Increased MTTR  
* Direct PR loss  
* Operator fatigue

## **Problems To Solve**

* Operators currently see too many alarms   
* The same alarm may repeat every few seconds  
* Critical alarms get buried under low-value events  
* Slower response, PR loss, downtime, higher MTTR  
* Grouping helps the operator **see the real problems immediately**  
* Deduplication **prevents repetitive alarms from cluttering the dashboard**

## **Goals**

Give operators **one clean view** of alarm groups instead of thousands of raw events.

The features must:

* **Reduce unnecessary alarms by half**  
* Group related alarms   
* Show the real issue  
* Enable faster action  
* Power future features like auto-ticketing, Model priority scoring

## **Scope**

### **In-Scope**

1. **Input alarms data (Via API)**  
2. **Normalize** **alarms** to a unified structure  
3. **Group alarms based on:**  
   * Asset hierarchy  
   * Alarm type  
   * Severity  
   * Message similarity  
   * Time window  
4. **Remove** **duplicates within groups**  
5. **Show grouped alarms in dashboard view**  
6. **Show raw alarms inside the group (expand/collapse)**  
7. **Allow “Create Ticket” manually per group**

### **Out-of-Scope**

* Full ticket lifecycle  
* Technician assignment logic  
* Model based prioritization  
* PR-impact models  
* SLA engine  
* Root-cause analysis

These will be referenced as **future enhancements.** (not part of this PRD)

## **Users and Workflow**

### **Primary User: Operator Monitor**

* Needs a clean alarm view  
* Must quickly identify faults  
* Wants to avoid scanning thousands of alerts

### **Secondary User: Operations Manager**

* Needs overview of critical issues  
* Ensures SLA and MTTR performance

### **Tertiary User: Field Technician**

* Receives tickets when action is taken

## **User Stories**

### **Core**

1. As a control room operator, **I want alarms grouped by underlying issue so I can understand plant health quickly.**  
2. As a control room operator, **I want duplicates removed so I don’t waste time checking the same alarm repeatedly.**  
3. As an operator, **I want to expand a group to see raw alarms so I can validate the grouping logic.**  
4. As an operator, **I want duplicate alarms collapsed so I don’t waste time checking the same alarm over and over.**  
5. As an operator, **I want alarms that share the same root cause grouped together so I can understand the real issue quickly.**  
6. As an operator, **I want to expand a grouped alarm to see all raw alarms inside it to verify accuracy.**  
7. As an operator, **I want to create a maintenance ticket for a grouped alarm so the issue can be passed to the field team.**

### **Supportive**

4. As an operator, **I want to manually create a ticket from a grouped alarm.**  
5. As an Operations Manager, **I want metrics on noise reduction.**

### **Future (not included)**

6. Model auto-prioritization  
7. Automatic ticket creation  
8. PR-impact scoring

## **Functional Requirements**

### **FR-01: Alarm Normalization**

All raw alarms must be unified after transforming:

* alarm\_id  
* asset\_id  
* asset\_type (solar/wind/BESS)  
* severity  
* message  
* timestamp  
* category  
* source

### **FR-02: Grouping Logic** 

A group is created when alarms match on:

* Same asset\_id  
* Same alarm category  
* Similar message (string similarity \> 80%)   
* Occur within a time window (configurable, default 10 minutes)

### **FR-03: Deduplication Logic**

Within a group:

* Exact duplicates are removed  
* Only unique alarm messages remain  
* Repeated alarms increment a “count” badge

### **FR-04: Alarm Group Display**

Grouped alarms must show:

* Group name (message summary)  
* Severity (highest severity within the group)  
* Impact indicator (optional placeholder)  
* Count of raw alarms  
* Asset type & asset name  
* Time of first/last event

### **FR-05: Drill Down**

Clicking a group opens:

* List of raw alarms  
* Timestamps  
* Metadata

### **FR-06: Manual Ticket Creation**

Button: **“Create Ticket”**

* Opens a slide-over with alarm details  
* **Status \= “Open”**  
* Assigned default \= **Unassigned**

### **FR-07: Metrics**

Metrics at the top:

* Raw alarms count  
* Grouped alarms count  
* Noise reduction %  
* Critical groups count

## **Non-Functional Requirements**

1. Must handle large datasets  
2. Must work with solar, wind, and BESS alarms  
3. UI must remain responsive for up to 10k alarms  
4. Results must be consistent regardless of alarm order  
5. Dashboard should load in \< 2 seconds

## **Edge Cases**

* Same asset, similar message, but far apart in time **that is NOT grouped**

* Different assets, same message **that is NOT grouped**

* A single alarm with no matches **that is it becomes a group of 1**

* Very frequent alarms (\>50/min) **that it** **must not crash engine**

## **Acceptance Criteria**

1. **Grouping** must reduce visible alarms by **at least 50%** on the provided dataset.

2. **Correct Grouping:** No group should contain alarms from different asset IDs.

3. **Correct Deduplication:** Duplicates must not appear in the UI; count should reflect how many were removed.

4. **Severity Calculation:** Group severity must be the highest severity among included alarms.

5. **Drill-down Works:** Clicking a group must show underlying raw alarms.

6. **Performance:** Grouping engine processes ≤ 10,000 alarms in under 1 second.

7. **Ticket Creation:** Create Ticket should open a form with pre-filled group details.

## **Dependencies**

* Alarm ingestion pipeline (API)  
* Asset metadata availability  
* Frontend SaaS UI  
* Backend grouping logic

## **Future Scope**

1. **AI-Based Prioritization Model**  
   Rank groups based on severity \+ frequency \+ impact.  
2. **Auto-Ticketing**  
   Critical groups → auto ticket.  
3. **PR/Availability Impact Estimation**  
   Estimate revenue loss per group.  
4. **Technician Assignment & SLA Engine**  
   Operational execution.

## **Success Metrics**

* Alarm list reduction: **50%**  
* Time to identify critical fault: **down by 50%**  
* Operator screen time saved per shift  
* User satisfaction score for groups accurately mapped to issues

