import { Fragment, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { CLIENT_FLAG_GROUPS, ESTATE_PIECE_IDS, insurerOptions, ipaRequired, LA_ABUSE_PIECE_IDS, LEAD_PAINT_PIECE_IDS, POA_PIECE_IDS, stateName, stateOptions } from "../config/catalog";
import type { ClientFlag } from "../config/catalog";
import { countiesFor, placeLabel } from "../config/counties";
import { IPA_PIECE_IDS, LIFE_PIECE_IDS, puzzleSlots } from "../config/pieces";
import { progressFor } from "../lib/clients";
import { linkStamp } from "../lib/links";
import { repHref } from "../lib/routing";
import { formatContactNumber } from "../lib/phone";
import { useStore } from "../store";
import { AdvanceDialog } from "./AdvanceDoc";
import { ContinuedContactDialog, LifeAffidavitDialog } from "./LifeDocs";
import { CopyLinks, StateForms } from "./CopyLinks";
import { ConfirmDialog, LinkDialog, MoveDialog, NameDialog } from "./dialogs";
import { Guidance } from "./Guidance";
import { ExtraStrip, PuzzleBoard, safeHref } from "./Puzzle";
import { Crumbs, Meter } from "./ui";
import type { PieceDef } from "../types";

export function BoardPage({ clientId }: { clientId: string }) {
  const store = useStore();
  const client = store.clients.find((item) => item.id === clientId) ?? null;
  const rep = client ? store.reps.find((item) => item.id === client.repId) ?? null : null;
  const [editing, setEditing] = useState<PieceDef | null>(null);
  const [clearing, setClearing] = useState<PieceDef | null>(null);
  const [renaming, setRenaming] = useState(false);
  const [moving, setMoving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [unfunding, setUnfunding] = useState(false);
  const [advance, setAdvance] = useState(false);
  const [lifeDoc, setLifeDoc] = useState(false);
  const [notifierDoc, setNotifierDoc] = useState(false);

  useEffect(() => {
    setEditing(null);
    setClearing(null);
  }, [clientId]);

  if (!client || !rep) {
    return (
      <section className="page">
        <Crumbs />
        <div className="empty">
          <h1>That client is not on the shared boards</h1>
          <p>
            <a href="#/">Back to reps</a>
          </p>
        </div>
      </section>
    );
  }

  const progress = progressFor(client);
  const core = puzzleSlots(progress.pieces);
  const standardCount = core.filter((piece) => piece).length;
  const spia = client.dealType === "spia";
  const extras = progress.pieces.filter((piece) => piece.group === "extra");
  const lifeIds = new Set<string>(LIFE_PIECE_IDS);
  const ipaIds = new Set<string>(IPA_PIECE_IDS);
  const laIds = new Set<string>(LA_ABUSE_PIECE_IDS);
  const estateIds = new Set<string>(ESTATE_PIECE_IDS);
  const poaIds = new Set<string>(POA_PIECE_IDS);
  const leadPaintIds = new Set<string>(LEAD_PAINT_PIECE_IDS);
  const lifePieces = extras.filter((piece) => lifeIds.has(piece.id));
  const ipaPieces = extras.filter((piece) => ipaIds.has(piece.id));
  const laPieces = extras.filter((piece) => laIds.has(piece.id));
  const estatePieces = extras.filter((piece) => estateIds.has(piece.id));
  const poaPieces = extras.filter((piece) => poaIds.has(piece.id));
  const leadPaintPieces = extras.filter((piece) => leadPaintIds.has(piece.id));
  const statePieces = extras.filter((piece) => !lifeIds.has(piece.id) && !ipaIds.has(piece.id) && !laIds.has(piece.id) && !estateIds.has(piece.id) && !poaIds.has(piece.id) && !leadPaintIds.has(piece.id));
  const waived = new Set(client.notApplicable);
  const ipaForced = !spia && ipaRequired(client.state);
  const fasanoHref = safeHref(lifePieces.find((piece) => piece.id === "fasano")?.formUrl);
  const done = progress.total > 0 && progress.missing.length === 0;

  function saveLink(piece: PieceDef, url: string, label: string) {
    const error = store.setLink(client!.id, piece.id, url, label);
    if (error) return error;
    store.notify(`Link saved for ${piece.label}.`);
    setEditing(null);
    return null;
  }

  function dropLink(piece: PieceDef, url: string) {
    const error = store.setLink(client!.id, piece.id, url, "");
    if (error) store.notify(error);
    else store.notify(`Link saved for ${piece.label}.`);
  }

  function boardFlag(flag: ClientFlag): ReactNode {
    switch (flag.id) {
      case "spia":
        return (
          <label key={flag.id} className="checkline" title={flag.title}>
            <input
              type="checkbox"
              checked={spia}
              onChange={(event) => store.updateClient(client!.id, { dealType: event.target.checked ? "spia" : "structured" })}
            />
            {flag.label}
          </label>
        );
      case "la-abuse":
        return (
          <label key={flag.id} className="checkline" title={flag.title}>
            <input
              type="checkbox"
              checked={client!.laAbuse}
              onChange={(event) => store.updateClient(client!.id, { laAbuse: event.target.checked })}
            />
            {flag.label}
          </label>
        );
      case "life-contingent":
        return (
          <label key={flag.id} className="checkline" title={flag.title}>
            <input
              type="checkbox"
              checked={client!.lifeContingent}
              onChange={(event) => store.updateClient(client!.id, { lifeContingent: event.target.checked })}
            />
            {flag.label}
          </label>
        );
      case "estate":
        return (
          <label key={flag.id} className="checkline" title={flag.title}>
            <input
              type="checkbox"
              checked={client!.estate}
              onChange={(event) => store.updateClient(client!.id, { estate: event.target.checked })}
            />
            {flag.label}
          </label>
        );
      case "poa":
        return (
          <label key={flag.id} className="checkline" title={flag.title}>
            <input
              type="checkbox"
              checked={client!.poa}
              onChange={(event) => store.updateClient(client!.id, { poa: event.target.checked })}
            />
            {flag.label}
          </label>
        );
      case "lead-paint":
        return (
          <label key={flag.id} className="checkline" title={flag.title}>
            <input
              type="checkbox"
              checked={client!.leadPaint}
              onChange={(event) => store.updateClient(client!.id, { leadPaint: event.target.checked })}
            />
            {flag.label}
          </label>
        );
      case "ipa":
        return (
          <Fragment key={flag.id}>
            <label className="checkline" title={flag.title}>
              <input
                type="checkbox"
                checked={!spia && (ipaForced || client!.ipa)}
                disabled={spia || ipaForced}
                onChange={(event) => {
                  if (!spia && !ipaForced) store.updateClient(client!.id, { ipa: event.target.checked });
                }}
              />
              {flag.label}
            </label>
            {spia && <p className="hint ipa-note">IPA not needed for SPIA</p>}
            {ipaForced && <p className="hint ipa-note">IPA required in {stateName(client!.state)}</p>}
          </Fragment>
        );
    }
  }

  function markNotApplicable(piece: PieceDef, value: boolean) {
    const next = new Set(client!.notApplicable);
    if (value) next.add(piece.id);
    else next.delete(piece.id);
    store.updateClient(client!.id, { notApplicable: [...next] });
  }

  return (
    <section className="page">
      <Crumbs rep={rep} client={client} />
      <div className="page-head">
        <div>
          <h1>
            {client.name}
            {spia && <span className="spia-badge">SPIA</span>}
            {client.laAbuse && <span className="la-badge">LA abuse</span>}
            {(ipaForced || (!spia && client.ipa)) && <span className="ipa-badge">IPA</span>}
            {client.lifeContingent && <span className="life-badge">Life contingent</span>}
            {client.estate && <span className="estate-badge">Estate</span>}
            {client.poa && <span className="poa-badge">POA</span>}
            {client.leadPaint && <span className="lead-paint-badge">Lead Paint</span>}
          </h1>
          <p className="quiet">{placeLabel(client.state, client.county)}</p>
          <p>
            Click a piece to paste an https link, or drag a link onto it. {progress.filled} of {progress.total} complete.
          </p>
        </div>
        <div className="button-row">
          <button type="button" className="btn ghost" onClick={() => setAdvance(true)}>
            Advance document
          </button>
          <button type="button" className="btn ghost" onClick={() => setRenaming(true)}>
            Rename
          </button>
          <button type="button" className="btn ghost" onClick={() => setMoving(true)}>
            Move
          </button>
          {client.funded ? (
            <button type="button" className="btn ghost" onClick={() => setUnfunding(true)}>
              Unfund
            </button>
          ) : (
            <button type="button" className="btn ghost" onClick={() => store.markFunded(client.id)}>
              Mark as funded
            </button>
          )}
          <button type="button" className="btn danger" onClick={() => setDeleting(true)}>
            Delete
          </button>
        </div>
      </div>

      <form className="meta-form" onSubmit={(event) => event.preventDefault()}>
        <label>
          State
          <select value={client.state} onChange={(event) => store.updateClient(client.id, { state: event.target.value, county: "" })}>
            <option value="">Select a state</option>
            {stateOptions().map((option) => (
              <option key={option.code} value={option.code}>
                {option.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          County
          <select
            value={client.county}
            disabled={!client.state}
            onChange={(event) => store.updateClient(client.id, { county: event.target.value })}
          >
            <option value="">{client.state ? "Select a county" : "Select a state first"}</option>
            {countiesFor(client.state).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="span-row">
          Insurance company
          <select
            value={client.laAbuse ? "" : client.insurer}
            disabled={client.laAbuse}
            onChange={(event) => store.updateClient(client.id, { insurer: event.target.value })}
          >
            <option value="">{client.laAbuse ? "LA abuse" : "Select an insurer"}</option>
            {insurerOptions().map((option) => (
              <option key={option.code} value={option.code}>
                {option.name}
              </option>
            ))}
          </select>
          {client.laAbuse && <span className="hint">No insurance company for LA abuse cases</span>}
        </label>
        <div className="option-groups">
          {CLIENT_FLAG_GROUPS.map((group) => (
            <fieldset key={group.id} className="option-group">
              <legend>{group.label}</legend>
              {group.flags.map((flag) => boardFlag(flag))}
            </fieldset>
          ))}
        </div>
      </form>

      <CopyLinks client={client} pieces={progress.pieces} />

      <div className="board-layout">
        <div>
          <div className="status" aria-live="polite">
            <div>
              <p className="status-count">
                {progress.filled} of {progress.total} complete
              </p>
              {extras.length > 0 && (
                <p className="hint">
                  Standard {standardCount}, plus {extras.length} more for this file.
                </p>
              )}
              <Meter filled={progress.filled} total={progress.total} />
            </div>
            <div>
              <h2>Missing</h2>
              {progress.missing.length === 0 ? (
                <p>All required documents have a link.</p>
              ) : (
                <ul className="missing">
                  {progress.missing.map((piece) => (
                    <li key={piece.id}>
                      <button type="button" onClick={() => setEditing(piece)}>
                        {piece.label}
                      </button>
                      {piece.group === "extra" && <span className="tag">Added</span>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {done && <p className="complete-banner">All required links are in. The picture is complete.</p>}

          <form className="board-contact" onSubmit={(event) => event.preventDefault()}>
            <label>
              Best contact number
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(555) 555-5555"
                maxLength={40}
                value={client.bestContactNumber}
                onChange={(event) => store.updateClient(client.id, { bestContactNumber: formatContactNumber(event.target.value) })}
              />
            </label>
            <label>
              Time at address
              <input
                maxLength={80}
                placeholder="3 years"
                value={client.timeAtAddress}
                onChange={(event) => store.updateClient(client.id, { timeAtAddress: event.target.value })}
              />
            </label>
          </form>

          <PuzzleBoard
            pieces={core}
            links={client.links}
            complete={done}
            onEdit={setEditing}
            onClear={setClearing}
            onDropLink={dropLink}
            onReject={(message) => store.notify(message)}
            paperCheck={client.paperCheck}
            onPaperCheck={(checked) => store.updateClient(client.id, { paperCheck: checked })}
          />

          <div className="extra-block">
            <h2>State and insurer documents</h2>
            {statePieces.length === 0 ? (
              <p className="hint">
                {client.state || client.insurer
                  ? "No extra documents for this selection. The standard 11 still apply."
                  : "Set a state or insurer if this file needs anything beyond the standard 11."}
              </p>
            ) : (
              <>
                <p className="hint">These pieces are added from the state and insurer rules. They count toward the total.</p>
                <ExtraStrip
                  pieces={statePieces}
                  links={client.links}
                  onEdit={setEditing}
                  onClear={setClearing}
                  onDropLink={dropLink}
                  onReject={(message) => store.notify(message)}
                />
              </>
            )}
          </div>

          {laPieces.length > 0 && (
            <div className="extra-block">
              <h2>LA abuse documents</h2>
              <p className="hint">
                These two count toward the total. Turning LA abuse off hides them and keeps any links already saved.
              </p>
              <ExtraStrip
                pieces={laPieces}
                links={client.links}
                onEdit={setEditing}
                onClear={setClearing}
                onDropLink={dropLink}
                onReject={(message) => store.notify(message)}
              />
            </div>
          )}

          {ipaPieces.length > 0 && (
            <div className="extra-block">
              <h2>IPA</h2>
              <p className="hint">
                {ipaForced
                  ? `IPA required in ${stateName(client.state)}. These two count toward the total.`
                  : "These two count toward the total. Turning IPA off hides them and keeps any links already saved."}
              </p>
              <ExtraStrip
                pieces={ipaPieces}
                links={client.links}
                onEdit={setEditing}
                onClear={setClearing}
                onDropLink={dropLink}
                onReject={(message) => store.notify(message)}
              />
            </div>
          )}

          {poaPieces.length > 0 && (
            <div className="extra-block">
              <h2>POA</h2>
              <p className="hint">This counts toward the total. Turning POA off hides it and keeps any link already saved.</p>
              <ExtraStrip
                pieces={poaPieces}
                links={client.links}
                onEdit={setEditing}
                onClear={setClearing}
                onDropLink={dropLink}
                onReject={(message) => store.notify(message)}
              />
            </div>
          )}

          {leadPaintPieces.length > 0 && (
            <div className="extra-block">
              <h2>Lead Paint</h2>
              <p className="hint">This counts toward the total. Turning Lead Paint off hides it and keeps any link already saved.</p>
              <ExtraStrip
                pieces={leadPaintPieces}
                links={client.links}
                onEdit={setEditing}
                onClear={setClearing}
                onDropLink={dropLink}
                onReject={(message) => store.notify(message)}
              />
            </div>
          )}

          {estatePieces.length > 0 && (
            <div className="extra-block">
              <h2>Estate documents</h2>
              <p className="hint">
                These count toward the total. Will can be marked not applicable. Turning Estate off hides them and keeps any links already saved.
              </p>
              <ExtraStrip
                pieces={estatePieces}
                links={client.links}
                notApplicable={waived}
                onNotApplicable={markNotApplicable}
                onEdit={setEditing}
                onClear={setClearing}
                onDropLink={dropLink}
                onReject={(message) => store.notify(message)}
              />
            </div>
          )}

          {lifePieces.length > 0 && (
            <div className="extra-block">
              <h2>Life contingent documents</h2>
              <p className="hint">
                These five count toward the total. Turning Life contingent off hides them and keeps any links already saved.
              </p>
              <div className="button-row">
                <button type="button" className="btn" onClick={() => setLifeDoc(true)}>
                  Life Affidavit
                </button>
                <button type="button" className="btn" onClick={() => setNotifierDoc(true)}>
                  2 Person Notifier (Designation of Continued Contact)
                </button>
              </div>
              <ExtraStrip
                pieces={lifePieces}
                links={client.links}
                onEdit={setEditing}
                onClear={setClearing}
                onDropLink={dropLink}
                onReject={(message) => store.notify(message)}
              />
              {fasanoHref && (
                <p className="hint form-ref">
                  Blank Fasano template:{" "}
                  <a href={fasanoHref} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                    Open
                  </a>
                  . This is the company form, not this client&apos;s document.
                </p>
              )}
            </div>
          )}

          <ol className="doc-list">
            {progress.pieces.map((piece) => {
              const link = client.links[piece.id];
              return (
                <li key={piece.id}>
                  <div>
                    <strong>{piece.label}</strong>
                    <span>
                      {link
                        ? `${link.label} · ${linkStamp(link)}`
                        : piece.id === "funding" && client.paperCheck
                          ? "Paper check requested"
                          : "No link yet"}
                    </span>
                  </div>
                  <div className="button-row">
                    <button type="button" className="btn ghost" onClick={() => setEditing(piece)}>
                      {link ? "Edit" : "Paste link"}
                    </button>
                    {link && (
                      <a className="btn ghost" href={link.url} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                        Open
                      </a>
                    )}
                    {link && (
                      <button type="button" className="btn ghost" onClick={() => setClearing(piece)}>
                        Clear
                      </button>
                    )}
                    {piece.id === "funding" && (
                      <label className="checkline">
                        <input
                          type="checkbox"
                          checked={client.paperCheck}
                          onChange={(event) => store.updateClient(client.id, { paperCheck: event.target.checked })}
                        />
                        Paper check requested
                      </label>
                    )}
                    {piece.optional && (
                      <label className="checkline">
                        <input
                          type="checkbox"
                          checked={waived.has(piece.id)}
                          onChange={(event) => markNotApplicable(piece, event.target.checked)}
                        />
                        Not applicable
                      </label>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div>
          <StateForms stateCode={client.state} />
          <Guidance client={client} />
        </div>
      </div>

      <AdvanceDialog open={advance} clientName={client.name} clientState={client.state} onClose={() => setAdvance(false)} />
      <LifeAffidavitDialog open={lifeDoc} clientName={client.name} onClose={() => setLifeDoc(false)} />
      <ContinuedContactDialog open={notifierDoc} clientName={client.name} onClose={() => setNotifierDoc(false)} />
      {editing && (
        <LinkDialog
          key={`${editing.id}:${client.links[editing.id]?.url ?? ""}`}
          piece={editing}
          link={client.links[editing.id]}
          onClose={() => setEditing(null)}
          onSave={(url, label) => saveLink(editing, url, label)}
          onClear={() => {
            setClearing(editing);
            setEditing(null);
          }}
        />
      )}
      <ConfirmDialog
        open={Boolean(clearing)}
        title={`Remove the link for ${clearing?.label ?? "this piece"}?`}
        body="The address is removed for everyone. The file on the shared drive is not touched."
        confirmLabel="Clear link"
        danger
        onClose={() => setClearing(null)}
        onConfirm={() => {
          if (!clearing) return;
          store.clearLink(client.id, clearing.id);
          store.notify(`Cleared ${clearing.label}.`);
          setClearing(null);
        }}
      />
      <NameDialog
        open={renaming}
        title="Rename client"
        label="Client name"
        initial={client.name}
        confirmLabel="Save"
        onClose={() => setRenaming(false)}
        onSubmit={(value) => store.renameClient(client.id, value)}
      />
      <MoveDialog
        open={moving}
        reps={store.reps}
        currentRepId={client.repId}
        onClose={() => setMoving(false)}
        onMove={(repId) => {
          store.moveClient(client.id, repId);
          store.notify("Client moved.");
          setMoving(false);
        }}
      />
      <ConfirmDialog
        open={unfunding}
        title="Return this client to the active list?"
        body="The board stays with the same rep and keeps its links. It shows in that rep's client list again."
        confirmLabel="Unfund"
        onClose={() => setUnfunding(false)}
        onConfirm={() => {
          store.unfund(client.id);
          store.notify("Client returned to the active list.");
          setUnfunding(false);
        }}
      />
      <ConfirmDialog
        open={deleting}
        title={`Delete ${client.name}?`}
        body="This client and their links will be removed for everyone. Files on the shared drive are not touched."
        confirmLabel="Delete client"
        danger
        onClose={() => setDeleting(false)}
        onConfirm={() => {
          const repId = client.repId;
          store.deleteClient(client.id);
          store.notify(`${client.name} was removed from the shared boards.`);
          location.hash = repHref(repId);
        }}
      />
    </section>
  );
}
