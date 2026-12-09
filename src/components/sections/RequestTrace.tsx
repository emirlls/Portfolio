import type { CSSProperties } from "react";
import "./RequestTrace.css";

interface TraceSpan {
    name: string;
    detail: string;
    duration: string;
}

const REQUEST = { method: "GET", path: "/api/app/donors/nearby?radius=5km" };

const SPANS: TraceSpan[] = [
    { name: "auth", detail: "OpenIddict token validated", duration: "3 ms" },
    { name: "cache", detail: "Redis miss, reading from db", duration: "1 ms" },
    { name: "query", detail: "PostgreSQL geo filter, 42 rows", duration: "18 ms" },
    { name: "event", detail: "RabbitMQ DonorMatched published", duration: "2 ms" }
];

const RESPONSE: TraceSpan = { name: "200", detail: "OK", duration: "26 ms" };

/** Delays each line's entrance so the trace prints top to bottom. */
const lineStyle = (index: number) => ({ "--line-index": index }) as CSSProperties;

function SpanLine({ span, index, className }: { span: TraceSpan; index: number; className?: string }) {
    return (
        <li className={className} style={lineStyle(index)}>
            <span className="trace__span">{span.name}</span>
            <span className="trace__detail">{span.detail}</span>
            <span className="trace__ms">{span.duration}</span>
        </li>
    );
}

/** The hero's signature: one request travelling through a backend. */
export function RequestTrace({ caption }: { caption: string }) {
    return (
        <figure className="trace" aria-labelledby="trace-caption">
            <div className="trace__bar">
                <span className="trace__dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                </span>
                <span>vitallink-api / trace</span>
            </div>

            <ol className="trace__lines">
                <li className="trace__request" style={lineStyle(0)}>
                    <span className="trace__method">{REQUEST.method}</span> {REQUEST.path}
                </li>
                {SPANS.map((span, index) => (
                    <SpanLine key={span.name} span={span} index={index + 1} />
                ))}
                <SpanLine span={RESPONSE} index={SPANS.length + 1} className="trace__response" />
            </ol>

            <figcaption className="trace__caption" id="trace-caption">
                {caption}
            </figcaption>
        </figure>
    );
}
