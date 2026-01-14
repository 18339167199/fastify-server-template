import NodeSchedule from 'node-schedule';
import Service from '../service';

class JobService extends Service {
    private jobs: Map<string, NodeSchedule.Job> = new Map();

    load() {}
    unload() {
        for (const [, job] of this.jobs) {
            job.cancel();
        }
        this.jobs.clear();
    }

    add(name: string, spec: NodeSchedule.Spec, callback: NodeSchedule.JobCallback) {
        if (this.jobs.has(name)) {
            this.jobs.get(name)!.cancel();
        }
        this.jobs.set(name, NodeSchedule.scheduleJob(spec, callback));
    }
    delete(name: string) {
        if (this.jobs.has(name)) {
            this.jobs.get(name)!.cancel();
            this.jobs.delete(name);
        }
    }
}

export default JobService;
