-- CIS 310 | SCDMV Form 400 | Five business queries
-- Recovered verbatim from the final team presentation (slides 18, 20, 22, 24, 26).
-- Run against the populated project database.

-- Query 1: Submission Methods
SELECT a.submission_method,
       count(*) AS applications,
       count(*) FILTER (WHERE ato.application_id IS NOT NULL)
           AS expedite_requests
FROM application a
LEFT JOIN application_title_option ato
       ON ato.application_id = a.application_id
      AND ato.title_option_id = 2          -- Expedite Title
GROUP BY a.submission_method
ORDER BY applications DESC;

-- Query 2: Estimated IMF per Title
SELECT td.application_id,
       coalesce(te.exemption_category, 'None') AS exemption,
       p.sales_price,
       CASE WHEN td.exemption_code IS NOT NULL
              OR p.sales_price IS NULL THEN 0.00
            ELSE least(round(p.sales_price * 0.05, 2), 500.00)
       END AS estimated_imf
FROM title_detail td
LEFT JOIN purchase p
       ON p.title_app_id = td.title_app_id
LEFT JOIN tax_exemption te
       ON te.exemption_code = td.exemption_code
ORDER BY estimated_imf DESC, td.application_id;

-- Query 3: Plate Inventory
SELECT pa.plate_action_name,
       coalesce(pt.plate_type_name, '(existing plate)')
           AS plate_type,
       count(*) AS registrations
FROM registration_details rd
JOIN plate_action pa
  ON pa.plate_action_id = rd.plate_action_id
LEFT JOIN plate_type pt
       ON pt.plate_type_id = rd.new_plate_type_id
GROUP BY pa.plate_action_name, pt.plate_type_name
ORDER BY registrations DESC, plate_type;

-- Query 4: Donate Life SC
SELECT count(*)               AS declarations,
       count(donation_amount) AS donors,
       round(100.0 * count(donation_amount) / count(*), 1)
                              AS pct_donated,
       sum(donation_amount)   AS total_donated,
       round(avg(donation_amount), 2) AS avg_donation
FROM owner_declaration;

-- Query 5: Amount Due at the Counter
WITH dues AS (
  SELECT a.application_id, o.legal_name AS primary_owner,
         CASE WHEN td.exemption_code IS NOT NULL
                OR p.sales_price IS NULL THEN 0
              ELSE least(round(p.sales_price * 0.05, 2), 500)
         END AS est_imf,
         CASE WHEN ato.application_id IS NULL THEN 0
              ELSE 20 END AS expedite_fee,
         coalesce(d.donation_amount, 0) AS donation
  FROM application a
  JOIN application_owner ao
    ON ao.application_id = a.application_id
   AND ao.owner_role = 'Primary'
  JOIN owner o ON o.owner_id = ao.owner_id
  LEFT JOIN title_detail td
         ON td.application_id = a.application_id
  LEFT JOIN purchase p ON p.title_app_id = td.title_app_id
  LEFT JOIN application_title_option ato
         ON ato.application_id = a.application_id
        AND ato.title_option_id = 2
  LEFT JOIN owner_declaration d
         ON d.application_id = a.application_id
)
SELECT *, est_imf + expedite_fee + donation AS total_due
FROM dues
ORDER BY total_due DESC, application_id;
