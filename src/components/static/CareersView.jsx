'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  CalendarClock,
  GraduationCap,
  Mail,
  MapPin,
  Percent,
  Search,
  Wifi,
} from 'lucide-react';
import toast from 'react-hot-toast';
import jobsService from '@/services/jobs';
import { extractErrorMessage } from '@/services/api';
import { ErrorState } from '@/components/ui/States';
import Modal from '@/components/ui/Modal';
import JobApplicationForm from './JobApplicationForm';

const PERKS = [
  { icon: Percent, title: 'Employee discount', description: 'Generous discount on everything we make.' },
  { icon: CalendarClock, title: 'Flexible time off', description: 'Take what you need, no questions asked.' },
  { icon: GraduationCap, title: 'Learning budget', description: 'An annual budget to grow your skills.' },
];

const PROCESS = [
  { title: 'Apply', description: 'Send your resume and a note on why this role fits.' },
  { title: 'Intro call', description: '30 minutes with the hiring manager, no trick questions.' },
  { title: 'Team interview', description: 'Meet the people you would actually work with.' },
  { title: 'Offer', description: 'We move fast once we know it is a fit — usually within a week.' },
];

export default function CareersView() {
  const [status, setStatus] = useState('loading');
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [applyingJob, setApplyingJob] = useState(null);

  const load = () => {
    setStatus('loading');
    jobsService
      .list()
      .then(({ data }) => {
        setJobs(data.data.jobs);
        setStatus('success');
      })
      .catch((err) => {
        setError(extractErrorMessage(err));
        setStatus('error');
      });
  };

  useEffect(load, []);

  const departments = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.department))).sort(),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    const term = search.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesDepartment = !department || job.department === department;
      const matchesSearch =
        !term ||
        job.title.toLowerCase().includes(term) ||
        job.department.toLowerCase().includes(term) ||
        job.location.toLowerCase().includes(term);
      return matchesDepartment && matchesSearch;
    });
  }, [jobs, search, department]);

  const rolesByTeam = useMemo(
    () =>
      filteredJobs.reduce((acc, job) => {
        (acc[job.department] ||= []).push(job);
        return acc;
      }, {}),
    [filteredJobs]
  );

  const handleApplySuccess = () => {
    toast.success("Application submitted — we'll be in touch soon.");
    setApplyingJob(null);
  };

  return (
    <div>
      <section className="relative flex aspect-[4/3] items-end overflow-hidden sm:aspect-[16/7] lg:aspect-[21/6]">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80"
          alt="A small team collaborating around a table"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" />
        <div className="container relative pb-10 sm:pb-14">
          <span className="inline-flex items-center rounded-sm bg-white/15 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            We're hiring
          </span>
          <h1 className="mt-4 max-w-xl font-display text-3xl leading-[1.1] text-white sm:text-5xl">
            Build something worth keeping.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
            We're a small, remote team obsessed with getting the details right — from the weight of
            a fabric to the wording of a shipping confirmation.
          </p>
          <a href="#roles" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white underline underline-offset-4">
            See open roles <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="container py-14">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-lg p-6 lg:col-span-1">
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80"
              alt="Team member working remotely from a laptop"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
            <div className="relative">
              <Wifi className="h-6 w-6 text-white" strokeWidth={1.5} />
              <p className="mt-3 font-display text-lg text-white">Remote, async-first</p>
              <p className="mt-1 text-sm text-white/80">
                Work from anywhere, on a schedule that fits your life — not the other way around.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-2">
            {PERKS.map((perk) => (
              <div key={perk.title} className="rounded-lg border border-border bg-surface p-6">
                <perk.icon className="h-6 w-6 text-accent" strokeWidth={1.5} />
                <p className="mt-3 text-sm font-medium text-ink">{perk.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{perk.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container py-14">
          <h2 className="font-display text-2xl text-ink">How hiring works</h2>
          <div className="relative mt-10">
            <div className="absolute left-0 right-0 top-5 hidden h-px bg-border sm:block" />
            <div className="relative grid grid-cols-2 gap-8 sm:grid-cols-4">
              {PROCESS.map((step, i) => (
                <div key={step.title} className="flex flex-col items-center text-center">
                  <span className="z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface font-display text-sm text-ink">
                    {i + 1}
                  </span>
                  <p className="mt-3 text-sm font-medium text-ink">{step.title}</p>
                  <p className="mt-1 max-w-[16ch] text-xs leading-relaxed text-muted">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="roles" className="container scroll-mt-24 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl text-ink">Open roles</h2>
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search roles…"
                className="input w-full pl-9 sm:w-56"
              />
            </div>
            {departments.length > 0 && (
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="input w-full appearance-none sm:w-44"
              >
                <option value="">All departments</option>
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        <div className="mt-8">
          {status === 'error' ? (
            <ErrorState description={error} onRetry={load} />
          ) : status === 'loading' ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton h-20 rounded-lg" />
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border py-10 text-center text-sm text-muted">
              {jobs.length === 0 ? 'No open roles right now — check back soon.' : 'No roles match your search.'}
            </p>
          ) : (
            <div className="space-y-8">
              {Object.entries(rolesByTeam).map(([team, roles]) => (
                <div key={team}>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">{team}</p>
                  <div className="mt-3 space-y-2">
                    {roles.map((role) => (
                      <div
                        key={role._id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface px-6 py-5 transition duration-200 hover:border-ink/15 hover:shadow-soft"
                      >
                        <div>
                          <p className="text-sm font-medium text-ink">{role.title}</p>
                          <span className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                            <MapPin className="h-3.5 w-3.5" />
                            {role.location}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setApplyingJob(role)}
                          className="flex items-center gap-1 text-sm font-medium text-ink hover:text-accent"
                        >
                          Apply <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container pb-14">
        <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-accent-light/40 p-10 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-accent shadow-soft">
            <Mail className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-xl text-ink">Don't see the right role?</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Tell us what you'd add to the team anyway — we'd rather hear from you than miss a good
            fit because of an org chart.
          </p>
          <a href="mailto:careers@meridian.example" className="btn-primary mt-2">
            Email careers@meridian.example
          </a>
        </div>
      </section>

      <Modal
        isOpen={Boolean(applyingJob)}
        onClose={() => setApplyingJob(null)}
        title={applyingJob ? `Apply — ${applyingJob.title}` : ''}
        size="md"
      >
        {applyingJob && (
          <JobApplicationForm
            job={applyingJob}
            onSuccess={handleApplySuccess}
            onCancel={() => setApplyingJob(null)}
          />
        )}
      </Modal>
    </div>
  );
}
