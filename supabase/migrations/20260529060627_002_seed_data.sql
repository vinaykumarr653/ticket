/*
  # Seed Initial Data

  1. Teams
    - Development Team
    - Infrastructure Team
    - Database Team
    - Identity & Access Team
    - Support Team

  2. Categories
    - Bug
    - Change Request
    - Access Issue
    - Data Issue
    - Infrastructure

  3. Sample Tickets (10 realistic enterprise support tickets)
*/

-- Insert teams
INSERT INTO teams (name) VALUES
  ('Development Team'),
  ('Infrastructure Team'),
  ('Database Team'),
  ('Identity & Access Team'),
  ('Support Team')
ON CONFLICT (name) DO NOTHING;

-- Insert categories
INSERT INTO categories (name) VALUES
  ('Bug'),
  ('Change Request'),
  ('Access Issue'),
  ('Data Issue'),
  ('Infrastructure')
ON CONFLICT (name) DO NOTHING;

-- Insert sample tickets
INSERT INTO tickets (
  ticket_number, title, description, customer_name, customer_email, department,
  category_id, priority, team_id, sla_status, confidence_score, status,
  ai_response, root_cause_summary, created_at
) VALUES
  (
    'TKT-20260529-0001',
    'VPN Authentication Failure - Cannot connect to corporate network',
    'Unable to authenticate via VPN client. Receiving error "Authentication failed" when attempting to connect to corporate network. Last successful connection was 2 days ago. Tried restarting the client but issue persists.',
    'John Mitchell',
    'john.mitchell@enterprise.com',
    'Sales',
    (SELECT id FROM categories WHERE name = 'Infrastructure'),
    1,
    (SELECT id FROM teams WHERE name = 'Infrastructure Team'),
    'near_breach',
    96,
    'open',
    'Thank you for reporting this VPN authentication issue. Our AI Copilot has classified this as an Infrastructure-related issue and assigned it to the Infrastructure Team. The error suggests a potential authentication token expiry or certificate issue. We are investigating and will provide updates within the next 2 hours.',
    'Based on error patterns and recent network changes, this appears to be related to expired VPN certificates following last week''s security patch deployment.',
    now() - interval '4 hours'
  ),
  (
    'TKT-20260529-0002',
    'Production Database Timeout - Customer portal loading slowly',
    'Production database queries are timing out during peak hours. Customer portal takes 30+ seconds to load basic pages. This started happening after the latest product catalog update. Affecting all users globally.',
    'Sarah Chen',
    'sarah.chen@enterprise.com',
    'Operations',
    (SELECT id FROM categories WHERE name = 'Data Issue'),
    1,
    (SELECT id FROM teams WHERE name = 'Database Team'),
    'breached',
    98,
    'in_progress',
    'We acknowledge the critical database performance issue affecting the customer portal. Our Database Team has been notified and is actively investigating. Preliminary analysis suggests query optimization is needed for the new product catalog queries. ETA for resolution: 1 hour.',
    'Database performance analysis indicates missing indexes on the product catalog tables added in the recent update. Query execution plans show full table scans occurring during peak hours.',
    now() - interval '6 hours'
  ),
  (
    'TKT-20260529-0003',
    'Missing Customer Records in CRM System',
    'Approximately 500 customer records appear to be missing from the CRM system after the latest sync. Records from the Western region are particularly affected. Last successful sync was 3 days ago. Business operations are impacted.',
    'Michael Torres',
    'michael.torres@enterprise.com',
    'Customer Success',
    (SELECT id FROM categories WHERE name = 'Data Issue'),
    2,
    (SELECT id FROM teams WHERE name = 'Database Team'),
    'within_sla',
    91,
    'open',
    'Thank you for reporting this data integrity issue. The Database Team has been assigned and will investigate the sync failure. We will identify the root cause and restore missing records from backup. Expected resolution time: 4 hours.',
    'Analysis of sync logs shows a partial failure during the last integration run. The Western region segment was interrupted due to a network timeout.',
    now() - interval '2 hours'
  ),
  (
    'TKT-20260529-0004',
    'Request: Power BI Dashboard Export Access',
    'Need access to export functionality in the Power BI Sales Dashboard for quarterly reporting. Currently only have view access. Manager approval from Jennifer Lewis already provided via email. Required for quarterly business review presentation next week.',
    'Amanda Johnson',
    'amanda.johnson@enterprise.com',
    'Finance',
    (SELECT id FROM categories WHERE name = 'Access Issue'),
    3,
    (SELECT id FROM teams WHERE name = 'Identity & Access Team'),
    'within_sla',
    94,
    'in_progress',
    'We have received your access request for Power BI export functionality. The Identity & Access Team is processing your request. Manager approval has been verified. Expected completion within 1 business day.',
    'Standard access request with proper manager approval. User qualifies for enhanced reporting role based on job function.',
    now() - interval '1 day'
  ),
  (
    'TKT-20260529-0005',
    'Critical: Server CPU Utilization at 98% - Production Web Server',
    'Production web server PROD-WEB-03 showing 98% CPU utilization continuously for past 2 hours. Response times degraded significantly. Monitoring alerts triggered multiple times. Potential impact on customer transactions if not addressed immediately.',
    'David Kim',
    'david.kim@enterprise.com',
    'IT Operations',
    (SELECT id FROM categories WHERE name = 'Infrastructure'),
    1,
    (SELECT id FROM teams WHERE name = 'Infrastructure Team'),
    'breached',
    97,
    'in_progress',
    'This is a critical infrastructure alert. The Infrastructure Team is actively responding to the CPU utilization issue on PROD-WEB-03. We are scaling additional instances and investigating the root cause. Immediate action is being taken.',
    'The high CPU utilization is caused by a memory leak in the payment processing service deployed yesterday. The service is consuming excessive resources during transaction processing.',
    now() - interval '3 hours'
  ),
  (
    'TKT-20260529-0006',
    'SAP System Access Request - Finance Module',
    'Requesting access to SAP Finance Module for accounts payable processing. New role requirement due to department reorganization. Completed SAP training module last month. Manager: Robert Chen. Urgency: Required by end of week for month-end closing.',
    'Lisa Park',
    'lisa.park@enterprise.com',
    'Accounting',
    (SELECT id FROM categories WHERE name = 'Access Issue'),
    2,
    (SELECT id FROM teams WHERE name = 'Identity & Access Team'),
    'within_sla',
    93,
    'open',
    'Your SAP Finance Module access request has been received. The Identity & Access Team will verify training completion and process the access rights. Priority has been set to ensure completion before month-end closing.',
    'User has completed required SAP training prerequisites. Access can be granted following standard approval workflow.',
    now() - interval '5 hours'
  ),
  (
    'TKT-20260529-0007',
    'Payroll Data Sync Failure - Employee Records Not Updating',
    'Workday to ADP payroll sync has failed for the third time this week. Employee changes are not reflecting in the payroll system. This impacts new hires and salary adjustments. Sync log shows authentication errors with the ADP API.',
    'Rachel Green',
    'rachel.green@enterprise.com',
    'Human Resources',
    (SELECT id FROM categories WHERE name = 'Data Issue'),
    2,
    (SELECT id FROM teams WHERE name = 'Development Team'),
    'near_breach',
    88,
    'open',
    'We are aware of the recurring payroll sync failures between Workday and ADP. The Development Team is investigating the API authentication issues. A fix is in progress and we expect to resolve this before the next payroll cycle.',
    'API token for ADP integration expired yesterday. The renewal process was interrupted during last maintenance window. Renewing the token will restore sync functionality.',
    now() - interval '8 hours'
  ),
  (
    'TKT-20260529-0008',
    'Application Crash During Order Submission - E-commerce Platform',
    'Mobile app crashes when users attempt to submit orders over $10,000. Affecting premium tier customers specifically. Crash occurs after payment information is entered but before order confirmation. Multiple customer complaints received this morning.',
    'Chris Anderson',
    'chris.anderson@enterprise.com',
    'E-commerce',
    (SELECT id FROM categories WHERE name = 'Bug'),
    1,
    (SELECT id FROM teams WHERE name = 'Development Team'),
    'breached',
    92,
    'in_progress',
    'Critical bug acknowledged. Development Team has identified the issue in the order validation logic for high-value transactions. A hotfix is being prepared and will be deployed within 30 minutes.',
    'Root cause: Integer overflow in the order total validation when processing orders exceeding $10,000. Affects the native mobile app specifically due to 32-bit integer handling.',
    now() - interval '5 hours'
  ),
  (
    'TKT-20260529-0009',
    'Email Delivery Delays - External Recipients Not Receiving Messages',
    'Emails sent to external recipients experiencing 30+ minute delays. Internal email works fine. Issue started this morning. Affecting client communications and vendor engagements. Multiple departments impacted.',
    'Patricia White',
    'patricia.white@enterprise.com',
    'Marketing',
    (SELECT id FROM categories WHERE name = 'Infrastructure'),
    2,
    (SELECT id FROM teams WHERE name = 'Infrastructure Team'),
    'within_sla',
    85,
    'open',
    'Email delivery delays to external recipients have been noted. The Infrastructure Team is checking the mail gateway and external delivery queues. We are investigating potential blacklist or routing issues.',
    'External email delivery is queued due to a rate limit imposed by our email security gateway after a bulk marketing campaign this morning. Queue will clear within the hour.',
    now() - interval '45 minutes'
  ),
  (
    'TKT-20260529-0010',
    'Request: SharePoint Site Collection Admin Rights',
    'Need site collection administrator rights for the Marketing campaign repository SharePoint site. Required to manage permissions for 15 team members accessing campaign materials. Current access only allows content editing. Manager approval included.',
    'Kevin Brown',
    'kevin.brown@enterprise.com',
    'Marketing',
    (SELECT id FROM categories WHERE name = 'Access Issue'),
    3,
    (SELECT id FROM teams WHERE name = 'Identity & Access Team'),
    'within_sla',
    89,
    'resolved',
    'Your SharePoint site collection admin rights have been successfully granted. You can now manage permissions and settings for the Marketing campaign repository. Please login to SharePoint to verify access.',
    'Standard site collection admin request approved. User''s manager has confirmed the business need and appropriate access level.',
    now() - interval '2 days'
  );