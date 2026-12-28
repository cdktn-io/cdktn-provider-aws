# `dataAwsTimestreaminfluxdbDbBackups` Submodule <a name="`dataAwsTimestreaminfluxdbDbBackups` Submodule" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsTimestreaminfluxdbDbBackups <a name="DataAwsTimestreaminfluxdbDbBackups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups | aws_timestreaminfluxdb_db_backups}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackups;

DataAwsTimestreaminfluxdbDbBackups.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .dbResourceId(java.lang.String)
//  .region(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.dbResourceId">dbResourceId</a></code> | <code>java.lang.String</code> | The id of the DB instance or DB cluster to list backups for. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.region">region</a></code> | <code>java.lang.String</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `dbResourceId`<sup>Optional</sup> <a name="dbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.dbResourceId"></a>

- *Type:* java.lang.String

The id of the DB instance or DB cluster to list backups for.

If omitted, all backups in the account and Region are returned.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#db_resource_id | DataAwsTimestreaminfluxdbDbBackups#db_resource_id}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.Initializer.parameter.region"></a>

- *Type:* java.lang.String

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#region | DataAwsTimestreaminfluxdbDbBackups#region}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetDbResourceId">resetDbResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetRegion">resetRegion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `resetDbResourceId` <a name="resetDbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetDbResourceId"></a>

```java
public void resetDbResourceId()
```

##### `resetRegion` <a name="resetRegion" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.resetRegion"></a>

```java
public void resetRegion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsTimestreaminfluxdbDbBackups resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackups;

DataAwsTimestreaminfluxdbDbBackups.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackups;

DataAwsTimestreaminfluxdbDbBackups.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackups;

DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackups;

DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataAwsTimestreaminfluxdbDbBackups resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataAwsTimestreaminfluxdbDbBackups to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataAwsTimestreaminfluxdbDbBackups that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsTimestreaminfluxdbDbBackups to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.backups">backups</a></code> | <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList">DataAwsTimestreaminfluxdbDbBackupsBackupsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceIdInput">dbResourceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.regionInput">regionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceId">dbResourceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.region">region</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `backups`<sup>Required</sup> <a name="backups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.backups"></a>

```java
public DataAwsTimestreaminfluxdbDbBackupsBackupsList getBackups();
```

- *Type:* <a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList">DataAwsTimestreaminfluxdbDbBackupsBackupsList</a>

---

##### `dbResourceIdInput`<sup>Optional</sup> <a name="dbResourceIdInput" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceIdInput"></a>

```java
public java.lang.String getDbResourceIdInput();
```

- *Type:* java.lang.String

---

##### `regionInput`<sup>Optional</sup> <a name="regionInput" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.regionInput"></a>

```java
public java.lang.String getRegionInput();
```

- *Type:* java.lang.String

---

##### `dbResourceId`<sup>Required</sup> <a name="dbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.dbResourceId"></a>

```java
public java.lang.String getDbResourceId();
```

- *Type:* java.lang.String

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.region"></a>

```java
public java.lang.String getRegion();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackups.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsTimestreaminfluxdbDbBackupsBackups <a name="DataAwsTimestreaminfluxdbDbBackupsBackups" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups.Initializer"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackupsBackups;

DataAwsTimestreaminfluxdbDbBackupsBackups.builder()
    .build();
```


### DataAwsTimestreaminfluxdbDbBackupsConfig <a name="DataAwsTimestreaminfluxdbDbBackupsConfig" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.Initializer"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackupsConfig;

DataAwsTimestreaminfluxdbDbBackupsConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .dbResourceId(java.lang.String)
//  .region(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dbResourceId">dbResourceId</a></code> | <code>java.lang.String</code> | The id of the DB instance or DB cluster to list backups for. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.region">region</a></code> | <code>java.lang.String</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `dbResourceId`<sup>Optional</sup> <a name="dbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.dbResourceId"></a>

```java
public java.lang.String getDbResourceId();
```

- *Type:* java.lang.String

The id of the DB instance or DB cluster to list backups for.

If omitted, all backups in the account and Region are returned.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#db_resource_id | DataAwsTimestreaminfluxdbDbBackups#db_resource_id}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsConfig.property.region"></a>

```java
public java.lang.String getRegion();
```

- *Type:* java.lang.String

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#region | DataAwsTimestreaminfluxdbDbBackups#region}

---

## Classes <a name="Classes" id="Classes"></a>

### DataAwsTimestreaminfluxdbDbBackupsBackupsList <a name="DataAwsTimestreaminfluxdbDbBackupsBackupsList" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackupsBackupsList;

new DataAwsTimestreaminfluxdbDbBackupsBackupsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get"></a>

```java
public DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference <a name="DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.data_aws_timestreaminfluxdb_db_backups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference;

new DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.dbResourceId">dbResourceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.deploymentType">deploymentType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.engineType">engineType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.expiresAfter">expiresAfter</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.kmsKeyId">kmsKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups">DataAwsTimestreaminfluxdbDbBackupsBackups</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `dbResourceId`<sup>Required</sup> <a name="dbResourceId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.dbResourceId"></a>

```java
public java.lang.String getDbResourceId();
```

- *Type:* java.lang.String

---

##### `deploymentType`<sup>Required</sup> <a name="deploymentType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.deploymentType"></a>

```java
public java.lang.String getDeploymentType();
```

- *Type:* java.lang.String

---

##### `engineType`<sup>Required</sup> <a name="engineType" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.engineType"></a>

```java
public java.lang.String getEngineType();
```

- *Type:* java.lang.String

---

##### `expiresAfter`<sup>Required</sup> <a name="expiresAfter" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.expiresAfter"></a>

```java
public java.lang.String getExpiresAfter();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `kmsKeyId`<sup>Required</sup> <a name="kmsKeyId" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.kmsKeyId"></a>

```java
public java.lang.String getKmsKeyId();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference.property.internalValue"></a>

```java
public DataAwsTimestreaminfluxdbDbBackupsBackups getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.dataAwsTimestreaminfluxdbDbBackups.DataAwsTimestreaminfluxdbDbBackupsBackups">DataAwsTimestreaminfluxdbDbBackupsBackups</a>

---



