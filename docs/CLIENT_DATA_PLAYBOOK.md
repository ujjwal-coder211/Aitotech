# Client data playbook

**Status:** written before the first client, on purpose. Nothing here is
retrofitted around a system that already exists, which is the only time it is
cheap to get right.

This is the operating manual behind the promises on aitotech.in — the public
ones on `/about` and `/work`, and the binding ones in `/terms`. If the code
and this document ever disagree, the code is wrong.

---

## 0. The one rule everything else follows from

The site says, in public:

> Everything runs on your own accounts and numbers, and you get all of them.
> Nothing is held back.

And the terms say we keep aggregated, de-identified statistics about our own
work.

**Both have to stay true at the same time.** That is only possible if the
statistics genuinely are not the client's data — not "their data with the
name column dropped", which is still their data and still often
re-identifiable. The whole playbook is about making that distinction real in
the implementation rather than only in the wording.

If you cannot explain to a client, in one sentence, why a particular metric
is not about them, do not collect it.

---

## 1. At scoping — before quoting

Ask these. The answers change the design, not just the paperwork.

- [ ] **Will this reach anyone under 18?** Coaching centre, school, paediatric
      clinic, tuition, youth sports, anything with a young audience.
      → If yes, see §5. It is the heaviest-penalty area in the Act and it
      changes architecture.
- [ ] **What personal data does this touch?** Name, phone, email, address,
      payment, location, health, biometrics, anything about a person.
- [ ] **Whose accounts will it run on?** Their Supabase/Meta/Razorpay/domain,
      in their name, paid by their card. The answer is always theirs. If a
      client wants us to host it on our account, that is a different
      engagement with different terms — do not do it by accident.
- [ ] **Who already has access, and who should?** Roles before build, not
      after.
- [ ] **Is there existing data to migrate?** Migrated data carries whatever
      consent it was collected under. Ask what people were told.
- [ ] **How long should data be kept?** DPDP requires erasure when the purpose
      is served. "Forever" is not an answer; make them pick.

Record the answers in the proposal. They become the engagement's data scope.

---

## 2. What goes in every client agreement

The website terms cover the website. A paid engagement needs its own, and
these clauses are not optional:

1. **Roles.** Client is Data Fiduciary, AitoTech is Data Processor. Spell it
   out — DPDP puts processor obligations on us through this contract and
   nowhere else.
2. **Purpose limitation.** We process only on their documented instructions,
   for the scope in §1.
3. **Breach notification — 24 hours.** We tell them within 24 hours of
   becoming aware. Their Rule 7 clock is 72 hours for the detailed report;
   ours exists so that clock is theirs to use. See §4.
4. **Sub-processors.** Name them (Supabase, Vercel, Meta, whoever). No new
   one without telling the client.
5. **Deletion on exit.** What we delete, when, and what we confirm in writing.
6. **Aggregated insights.** Mirrors `/terms` — and carries the opt-out, so a
   client who says no actually gets no.
7. **Handover.** Repository access, every credential, documentation. Written
   as a deliverable, not a courtesy.

---

## 3. Making "aggregated and de-identified" actually true

This is the section that keeps the clause honest. Four rules.

### 3.1 Drop identifiers at collection, not later

Writing PII to the analytics store and cleaning it on a schedule means there
was a window where it was there — in backups, in logs, in replicas. Never
write it.

```
BAD   insert { customer_phone, message, template_id, replied }
GOOD  insert { template_id, replied, industry, hour_of_day }
```

### 3.2 Never store free text

Customer messages, order notes, search queries and support tickets contain
names, phone numbers and addresses no matter how unlikely that seems. If a
metric needs free text, derive a category from it at write time and store the
category.

```
BAD   search_query: "rahul 9876543210 order"
GOOD  search_had_zero_results: true, search_term_length: 3
```

### 3.3 No client-level reporting below a threshold

A statistic drawn from one client is that client's data wearing a hat. Do not
report, show or act on any aggregate derived from fewer than **five** clients.
When the dataset is small — which it will be for a long time — most
cross-client metrics are simply not available yet. That is fine. Say so
instead of reporting a number that identifies somebody.

### 3.4 Separate stores, not separate columns

Operational data (the client's) and insight data (ours) live in different
tables, ideally different projects. A join key between them defeats the whole
arrangement, so do not create one. The insight row should carry no identifier
that maps back to a row anywhere else.

> **Test:** could we, if we wanted to, work out which client or which person a
> given insight row came from? If yes, it is not de-identified, whatever the
> terms say.

---

## 4. Breach drill

A breach in something we built is reportable **by the client**, not by us.
Our job is to make their 72 hours usable.

1. **Contain** — stop the leak before anything else. Rotate keys, revoke
   tokens, take the surface down if needed.
2. **Tell the client — within 24 hours of becoming aware.** Even with an
   incomplete picture. Say what is known, what is not, and what is being done.
3. **Write it down as it happens.** Times, systems, scope of data, people
   affected. Rule 7 needs specifics and memory invents them.
4. **Help them file.** They notify the Data Protection Board, then the
   affected people; detailed report within 72 hours. Draft it with them.
5. **Afterwards** — what changed so it cannot recur. In writing.

Do not wait for certainty before step 2. A late notification is the client's
liability, and it was our silence that caused it.

---

## 5. Children's data

The Act treats anyone **under 18** as a child. Required: verifiable parental
consent before processing. Prohibited outright: tracking, behavioural
monitoring and targeted advertising directed at children. No small-business
exemption.

If §1 flagged a young audience:

- [ ] No behavioural analytics on those users. Not reduced — none.
- [ ] No retargeting pixels, no ad SDKs, no audience export.
- [ ] Parental consent flow designed in, with the verification method agreed
      in writing before build.
- [ ] Nothing from that engagement enters the aggregate insight store at all.
      It is not worth the risk and the data is small anyway.
- [ ] Say all of this to the client in the proposal, so the cost is visible
      before they agree to it.

Education is one of the nine industries this business sells into. This will
come up.

---

## 6. Per-service notes

**Websites and landing pages.** Forms collect the minimum that answers the
enquiry. A privacy policy on the client's own domain, written for what their
form actually does — not copy-pasted from ours. Analytics without PII in URLs.

**WhatsApp automation.** Runs on the client's own WhatsApp Business account
and number. Templates approved under their account. Opt-out honoured in the
flow, not manually. Never move numbers between clients — this is the single
fastest way to destroy an agency's reputation and it is also illegal.

**AI chatbots.** Conversation logs are the client's. If a model provider is
in the path, say which one in the agreement and check their retention
settings. Do not train anything on a client's conversations.

**Custom software and CRM/ERP.** Roles and permissions before features.
Audit log from day one — retrofitting one is painful and DPDP expects it.

**Voice agents.** Not built yet. When they are: recording consent at the
start of the call, and the DLT/telecom position settled before the first
outbound call. See the earlier note on why form-triggered callbacks are the
defensible version.

---

## 7. Never

- Use one client's customer contacts for another client, or for our own
  marketing. Ever. Under any framing.
- Re-identify anyone from aggregated data, or ask a third party to.
- Sell data, in any form, to anyone.
- Keep a copy of client data after exit "just in case".
- Let a metric reach a dashboard if it came from fewer than five clients.
- Convert data a client trusted us with into data we treat as ours without
  asking the people it belongs to, at the time, in their own words.

---

## 8. Still outstanding

- [ ] A lawyer to read `/terms` §§ "Your data…", "Working on your behalf",
      "If something goes wrong…", "Children's data", and the matching privacy
      sections. Not urgent — no client relies on them yet — but before the
      first signed engagement.
- [ ] Confirm the DPDP Rules commencement dates against the Gazette
      notification (G.S.R. 846(E)) rather than secondary sources.
- [ ] A client agreement template carrying §2. The website terms do not cover
      a paid engagement.
- [ ] The insight store itself does not exist yet. When it is built, §3 is the
      specification.
