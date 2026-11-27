import { TicketStatusBadge } from "./TicketStatusBadge.js";
import { TicketPriorityBadge } from "./TicketPriorityBadge.js";
import { ResolutionEstimate } from "./ResolutionEstimate.js";

export function TicketRow(ticket) {

    return `

        <tr
            data-id="${ticket.id}"
            data-title="${(ticket.title || "").toLowerCase()}"
            data-category="${(ticket.category || "").toLowerCase()}"
            data-priority="${ticket.priority || ""}"
            data-status="${ticket.status || ""}"
            data-reporter="${(ticket.reporter_name || "").toLowerCase()}"
            data-assigned="${(ticket.assigned_name || "").toLowerCase()}"
        >

            <td data-label="ID">#${ticket.id}</td>

            <td data-label="Título">${ticket.title}</td>

            <td data-label="Categoría">${ticket.category}</td>

            <td data-label="Prioridad">${TicketPriorityBadge(ticket.priority)}</td>

            <td data-label="Tiempo estimado">${ResolutionEstimate({ ticket, compact: true })}</td>

            <td data-label="Estado">${TicketStatusBadge(ticket.status)}</td>

            <td data-label="Asignado a">
                ${
                    ticket.assigned_name
                        ? `
                            <span class="assigned-user">
                                <i class="bi bi-person-fill"></i>
                                ${ticket.assigned_name}
                            </span>
                        `
                        : `
                            <span class="assigned-empty">
                                <i class="bi bi-person-dash-fill"></i>
                                Sin asignar
                            </span>
                        `
                }
            </td>

            <td data-label="Solicitante">${ticket.reporter_name}</td>

            <td data-label="Fecha">${new Date(ticket.created_at).toLocaleDateString()}</td>

            <td data-label="Acciones">

                <button
                    class="view-ticket"
                    data-id="${ticket.id}">

                    <i class="bi bi-eye"></i>

                    Ver

                </button>

            </td>

        </tr>

    `;

}
